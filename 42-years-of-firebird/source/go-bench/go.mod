module fbbench

go 1.26.2

require (
	github.com/firebirdsql/fbx v0.0.0
	github.com/nakagami/firebirdsql v0.0.0
)

require (
	github.com/jackc/puddle/v2 v2.2.4 // indirect
	github.com/kardianos/osext v0.0.0-20190222173326-2bc1f35cddc0 // indirect
	github.com/nakagami/chacha20 v0.1.0 // indirect
	github.com/remyoudompheng/bigfft v0.0.0-20230129092748-24d4a6f8daec // indirect
	gitlab.com/nyarla/go-crypt v0.0.0-20160106005555-d9a5dc2b789b // indirect
	golang.org/x/sync v0.25.0 // indirect
	golang.org/x/text v0.45.0 // indirect
	modernc.org/mathutil v1.7.1 // indirect
)

replace github.com/firebirdsql/fbx => ../../src/fbx

replace github.com/nakagami/firebirdsql => ../../src/nk
