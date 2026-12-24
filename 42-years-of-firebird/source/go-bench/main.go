// Benchmark of the two Firebird drivers for Go against one local server.
// Usage: fbbench <which> <runs>   which = firebirdsql | fbx-sql | fbx
package main

import (
	"context"
	"database/sql"
	"encoding/json"
	"fmt"
	"os"
	"runtime"
	"sort"
	"strconv"
	"time"

	"github.com/firebirdsql/fbx"
	_ "github.com/firebirdsql/fbx/stdlib"
	"github.com/nakagami/firebirdsql"
)

const (
	nConnect = 200
	nSelect  = 20000
	nRows    = 200000
	nInsert  = 20000
	selSQL   = "select id, name, val, created from bench_t where id = ?"
	allSQL   = "select id, name, val, created from bench_t"
	insSQL   = "insert into bench_w (id, name, val, created) values (?, ?, ?, ?)"
)

var ctx = context.Background()

func must(err error) {
	if err != nil {
		panic(err)
	}
}

// ---- database/sql, the same code for both drivers ----

type sqlBench struct{ drv, dsn string }

func (b sqlBench) connect() {
	for i := 0; i < nConnect; i++ {
		db, err := sql.Open(b.drv, b.dsn)
		must(err)
		var one int
		must(db.QueryRow("select 1 from rdb$database").Scan(&one))
		must(db.Close())
	}
}

func (b sqlBench) open() *sql.DB {
	db, err := sql.Open(b.drv, b.dsn)
	must(err)
	db.SetMaxOpenConns(1)
	return db
}

func (b sqlBench) sel() {
	db := b.open()
	defer db.Close()
	tx, err := db.BeginTx(ctx, nil)
	must(err)
	st, err := tx.PrepareContext(ctx, selSQL)
	must(err)
	var id int64
	var name string
	var val float64
	var created time.Time
	for i := 0; i < nSelect; i++ {
		must(st.QueryRowContext(ctx, int64(i%nRows+1)).Scan(&id, &name, &val, &created))
	}
	must(st.Close())
	must(tx.Commit())
}

func (b sqlBench) fetch() {
	db := b.open()
	defer db.Close()
	rows, err := db.QueryContext(ctx, allSQL)
	must(err)
	var id int64
	var name string
	var val float64
	var created time.Time
	n := 0
	for rows.Next() {
		must(rows.Scan(&id, &name, &val, &created))
		n++
	}
	must(rows.Err())
	must(rows.Close())
	if n != nRows {
		panic(fmt.Sprint("rows: ", n))
	}
}

func (b sqlBench) insert() {
	db := b.open()
	defer db.Close()
	_, err := db.ExecContext(ctx, "delete from bench_w")
	must(err)
	now := time.Now()
	t0 := time.Now()
	tx, err := db.BeginTx(ctx, nil)
	must(err)
	st, err := tx.PrepareContext(ctx, insSQL)
	must(err)
	for i := 0; i < nInsert; i++ {
		_, err := st.ExecContext(ctx, int64(i), "name of row "+strconv.Itoa(i), float64(i)*1.5, now)
		must(err)
	}
	must(st.Close())
	must(tx.Commit())
	insertTime = time.Since(t0)
}

// firebirdsql's batch interface is reached through sql.Conn.Raw
func (b sqlBench) batch() {
	db := b.open()
	defer db.Close()
	_, err := db.ExecContext(ctx, "delete from bench_w")
	must(err)
	c, err := db.Conn(ctx)
	must(err)
	defer c.Close()
	now := time.Now()
	t0 := time.Now()
	must(c.Raw(func(dc any) error {
		pb, err := dc.(interface {
			PrepareBatch(context.Context, string, firebirdsql.BatchOptions) (*firebirdsql.PreparedBatch, error)
		}).PrepareBatch(ctx, insSQL, firebirdsql.BatchOptions{})
		if err != nil {
			return err
		}
		for i := 0; i < nInsert; i++ {
			if err := pb.Add(int64(i), "name of row "+strconv.Itoa(i), float64(i)*1.5, now); err != nil {
				return err
			}
		}
		if _, err = pb.Exec(ctx); err != nil { // outside a transaction, Exec commits
			return err
		}
		return pb.Close()
	}))
	insertTime = time.Since(t0)
}

// ---- fbx through its own interface ----

type fbxBench struct{ dsn string }

func (b fbxBench) connect() {
	for i := 0; i < nConnect; i++ {
		c, err := fbx.Connect(ctx, b.dsn)
		must(err)
		var one int
		must(c.QueryRow(ctx, "select 1 from rdb$database").Scan(&one))
		must(c.Close(ctx))
	}
}

func (b fbxBench) sel() {
	c, err := fbx.Connect(ctx, b.dsn)
	must(err)
	defer c.Close(ctx)
	tx, err := c.Begin(ctx)
	must(err)
	var id int64
	var name string
	var val float64
	var created time.Time
	for i := 0; i < nSelect; i++ {
		must(tx.QueryRow(ctx, selSQL, int64(i%nRows+1)).Scan(&id, &name, &val, &created))
	}
	must(tx.Commit(ctx))
}

func (b fbxBench) fetch() {
	c, err := fbx.Connect(ctx, b.dsn)
	must(err)
	defer c.Close(ctx)
	rows, err := c.Query(ctx, allSQL)
	must(err)
	var id int64
	var name string
	var val float64
	var created time.Time
	n := 0
	for rows.Next() {
		must(rows.Scan(&id, &name, &val, &created))
		n++
	}
	must(rows.Err())
	rows.Close()
	if n != nRows {
		panic(fmt.Sprint("rows: ", n))
	}
}

func (b fbxBench) insert() {
	c, err := fbx.Connect(ctx, b.dsn)
	must(err)
	defer c.Close(ctx)
	_, err = c.Exec(ctx, "delete from bench_w")
	must(err)
	now := time.Now()
	t0 := time.Now()
	tx, err := c.Begin(ctx)
	must(err)
	for i := 0; i < nInsert; i++ {
		_, err := tx.Exec(ctx, insSQL, int64(i), "name of row "+strconv.Itoa(i), float64(i)*1.5, now)
		must(err)
	}
	must(tx.Commit(ctx))
	insertTime = time.Since(t0)
}

func (b fbxBench) batch() {
	c, err := fbx.Connect(ctx, b.dsn)
	must(err)
	defer c.Close(ctx)
	_, err = c.Exec(ctx, "delete from bench_w")
	must(err)
	now := time.Now()
	t0 := time.Now()
	tx, err := c.Begin(ctx)
	must(err)
	pb, err := tx.PrepareBatch(ctx, insSQL)
	must(err)
	for i := 0; i < nInsert; i++ {
		must(pb.Add(int64(i), "name of row "+strconv.Itoa(i), float64(i)*1.5, now))
	}
	_, err = pb.Exec(ctx)
	must(err)
	must(tx.Commit(ctx))
	insertTime = time.Since(t0)
}

var insertTime time.Duration

type bench interface {
	connect()
	sel()
	fetch()
	insert()
}

func main() {
	which := os.Args[1]
	runs, _ := strconv.Atoi(os.Args[2])
	const where = "SYSDBA:benchpw1@localhost:3055/bench"
	var b bench
	switch which {
	case "firebirdsql":
		b = sqlBench{"firebirdsql", where}
	case "fbx-sql":
		b = sqlBench{"fbx", "firebird://" + where}
	case "fbx":
		b = fbxBench{"firebird://" + where}
	}
	if runs == 0 { // report what the connection negotiated
		drv, dsn := "firebirdsql", where
		if which != "firebirdsql" {
			drv, dsn = "fbx", "firebird://"+where
		}
		db, err := sql.Open(drv, dsn)
		must(err)
		var proto, crypt, auth, comp, ver string
		must(db.QueryRow("select trim(mon$remote_protocol), trim(coalesce(mon$wire_crypt_plugin,'none')), trim(mon$auth_method), trim(cast(mon$wire_compressed as varchar(5))), rdb$get_context('SYSTEM','ENGINE_VERSION') from mon$attachments where mon$attachment_id = current_connection").Scan(&proto, &crypt, &auth, &comp, &ver))
		var pv string
		must(db.QueryRow("select rdb$get_context('SYSTEM','CLIENT_VERSION') from rdb$database").Scan(new(sql.NullString)))
		fmt.Println(which, proto, crypt, auth, "compressed="+comp, ver, pv)
		return
	}
	tests := []struct {
		name string
		f    func()
		own  bool // the test times itself (leaves out the delete before it)
	}{
		{"connect", b.connect, false}, {"select", b.sel, false},
		{"fetch", b.fetch, false}, {"insert", b.insert, true},
	}
	if sb, ok := b.(sqlBench); ok && which == "firebirdsql" {
		tests = append(tests, struct {
			name string
			f    func()
			own  bool
		}{"batch", sb.batch, true})
	}
	if fb, ok := b.(fbxBench); ok {
		tests = append(tests, struct {
			name string
			f    func()
			own  bool
		}{"batch", fb.batch, true})
	}
	if len(os.Args) > 3 { // only the named test
		for _, t := range tests {
			if t.name == os.Args[3] {
				tests = tests[:1]
				tests[0] = t
			}
		}
	}
	out := map[string]any{"driver": which, "go": runtime.Version(), "runs": runs}
	for _, t := range tests {
		t.f() // one warm-up run, not counted
		var ms []float64
		for r := 0; r < runs; r++ {
			t0 := time.Now()
			t.f()
			d := time.Since(t0)
			if t.own {
				d = insertTime
			}
			ms = append(ms, float64(d.Microseconds())/1000)
		}
		sort.Float64s(ms)
		out[t.name] = map[string]any{"median": ms[len(ms)/2], "min": ms[0], "max": ms[len(ms)-1], "all": ms}
	}
	j, _ := json.Marshal(out)
	fmt.Println(string(j))
}
