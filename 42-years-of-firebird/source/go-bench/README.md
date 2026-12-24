# The benchmark of "Firebird and Go in 2026"

Pages 25 and 26 of [Firebird and Go in 2026](https://mariuz.github.io/firebird-go-2026/) show a small benchmark of the two Firebird drivers for Go, [nakagami/firebirdsql](https://github.com/nakagami/firebirdsql) and [FirebirdSQL/fbx](https://github.com/FirebirdSQL/fbx).
This folder holds the program that produced it, `main.go`, the SQL that made the tables, `setup.sql`, and every timing it printed, `results.json`: 196 numbers, in milliseconds.
The book's pages compute their table and chart from `results.json` when the book is built.

It was run once, on 25 December 2026, by the book, whose publisher has commits and two open pull requests in firebirdsql. It is one machine on one evening, and the machine was not quiet; read the cautions on page 26.

## What was measured

| | |
| --- | --- |
| Machine | Intel Core i7-9700K, 8 cores, 32 GB, Windows 11 Pro |
| Go | 1.26.2; one Windows executable with both drivers, cross-compiled under WSL (`GOOS=windows GOARCH=amd64`) |
| Server | Firebird 5.0.4 (WI-V5.0.4.1812), SuperServer, on the same machine, reached over TCP at `localhost` |
| Connection | login with Srp256, wire encryption with ChaCha64, no wire compression: the same for both drivers, read from `MON$ATTACHMENTS` |
| Drivers | firebirdsql at commit `fb3c181cda1d3b6d9e6311a56b6a8bf91cd4b603`; fbx at commit `6c517fd368aa311590724ec9252fb21fe751e944`; default options |
| Data | a new database with 8 KB pages; `BENCH_T` with 200,000 rows of four columns (BIGINT key, VARCHAR(40), DOUBLE PRECISION, TIMESTAMP); `BENCH_W`, the same shape, for the inserts |

The server was a private copy of Firebird 5.0.4 with its own security database, started as an application for the test (`firebird -a`), with `ServerMode = Super` and its own port in `firebird.conf` and everything else at the defaults.

Five tests. The first four use the same code for both drivers through `database/sql` (columns `firebirdsql` and `fbx-sql`) and are written again for fbx's own interface (column `fbx`):

| Test | What one run is | The book shows |
| --- | --- | --- |
| connect | 200 times: open, `select 1 from rdb$database`, close | milliseconds for one |
| select | 20,000 rows, one at a time by primary key, through one prepared statement in one transaction, each scanned | microseconds for one |
| fetch | one select of all 200,000 rows, each scanned into Go values | milliseconds for all |
| insert | 20,000 rows through one prepared statement in one transaction, timed to the end of the commit | microseconds a row |
| batch | the same 20,000 rows through each driver's own `PrepareBatch`, with default options | microseconds a row |

For fbx's own interface the statements are not prepared by hand: that interface caches prepared statements itself.
firebirdsql's batch is reached through `sql.Conn.Raw` and commits when it is executed outside a transaction; fbx's ran in a transaction that was then committed. There is no batch through `database/sql`, so `fbx-sql` has none.

Every test ran once unmeasured and then seven times. Pass 1 took the drivers in the order firebirdsql, fbx-sql, fbx; pass 2 in the reverse order. The batch test was added about an hour later and run the same way on its own (firebirdsql, fbx, then fbx, firebirdsql). The book shows the median of the fourteen runs and the lowest and highest.

## What it does not show

- The runs vary widely, by a factor of two and more within one column: other programs were working on the machine. Only two differences are larger than that noise: the fetch, where fbx was about twice as fast, and the batch insert, where firebirdsql was about twice as fast. Connecting through fbx's own interface was also quicker than through firebirdsql in every run, but narrowly (at most 73 ms against at least 76).
- No network, one connection at a time, four column types, Firebird 5 on Windows only. Nothing about pools, load, BLOBs, other servers or other systems.
- Nothing was tuned: no fetch size, no batch buffer size, no wire options.

## Running it again

1. Create an empty database and run `setup.sql` against it with `isql` (change the `connect` line).
2. Put clones of the two drivers beside this folder as the `replace` lines of `go.mod` say, or remove those lines and `go get` the versions you want to compare.
3. Change the address in `main.go` (`where`), then `go build` and run `fbbench firebirdsql 7`, `fbbench fbx-sql 7`, `fbbench fbx 7`. A third argument runs one test only, for example `fbbench fbx 7 batch`. `fbbench <driver> 0` prints what the connection negotiated.

The user name and password in `main.go` and `setup.sql` belonged to the private test server and to nothing else.
