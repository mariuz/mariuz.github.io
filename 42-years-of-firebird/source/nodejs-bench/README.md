# The benchmark of "Firebird and Node.js in 2026"

Pages 19 and 20 of [Firebird and Node.js in 2026](https://mariuz.github.io/firebird-nodejs-2026/) show a small benchmark of three Firebird drivers for Node.js.
This folder holds the script that produced it, `bench.js`, and everything it printed, `results.jsonl`: one line for each run of each driver, fifteen lines in all.

It was run once, on 24 December 2026, by the book, whose publisher maintains node-firebird. It is one machine on one evening; read the cautions on page 20.

## What was measured

| | |
| --- | --- |
| Machine | Intel Core i7-9700K, 8 cores, 32 GB, Windows 11 Pro |
| Node.js | 24.14.1 |
| Server | Firebird 5.0.4 (WI-V5.0.4.1812), SuperServer, on the same machine, reached over TCP at 127.0.0.1 |
| Connection | protocol 19, login with Srp256, wire encryption with ChaCha, no wire compression: the same for the three drivers, read from `MON$ATTACHMENTS` |
| Drivers | node-firebird 2.28.0; node-firebird-driver-native 3.7.1 with the fbclient of Firebird 5.0.4; node-firebird-driver-wire 0.0.1-beta.4 |
| Data | a new database; `BENCH_ITEMS` with 1,000 rows of six columns, `BENCH_BATCH` for the inserts, `BENCH_BLOBS` with one row |

The server was a private copy of Firebird 5.0.4 with its own security database, started as an application for the test, with these settings in `firebird.conf`:
`ServerMode = Super`, `WireCrypt = Enabled`, `AuthServer = Srp256, Srp`, `UserManager = Srp`.

Five workloads, the same SQL, rows and transaction boundaries for each driver:

| Workload | What one operation is | Warm-up, timed |
| --- | --- | --- |
| connect | attach to the database and detach | 3, 20 |
| point | one row by primary key through one prepared statement, in a read-only transaction | 50, 500 |
| rows | start a read-only transaction, select the 1,000 rows as objects, commit | 5, 40 |
| insert | start a transaction, 200 single inserts through one prepared statement, commit | 3, 20 |
| blob | start a transaction, write a 64 KB BLOB into one row, commit | 3, 20 |

node-firebird has no explicit prepared statement in its API; it ran with `statementCacheSize: 100`, which reuses the prepared statement. The script also times node-firebird's `executeBatchAsync` for the 200 rows (`insertBatchApi`); the other two drivers have no such call in their released versions.

Each operation is timed on its own with `process.hrtime`. A run prints the median, the quartiles and the minimum of each workload. The script was run five times for each driver, one process each time, taking the drivers in turn (node-firebird, native, wire, and again). The book prints the median of the five medians, and the lowest and the highest of them.

## The figures in the book

Milliseconds for one operation: median of the five runs, with the lowest and highest run in brackets.

| Workload | node-firebird | driver-native | driver-wire |
| --- | --- | --- | --- |
| connect | 124 (101 to 282) | 148 (67 to 212) | 76 (59 to 155) |
| point | 0.29 (0.28 to 0.44) | 0.27 (0.25 to 0.36) | 0.43 (0.40 to 0.47) |
| rows | 3.6 (3.5 to 4.3) | 26.4 (24.9 to 29.0) | 18.6 (18.1 to 20.5) |
| insert | 49 (37 to 93) | 35 (32 to 69) | 39 (31 to 60) |
| blob | 44 (40 to 63) | 17 (11 to 47) | 42 (11 to 75) |

node-firebird's batch call wrote the 200 rows in 18 ms (8 to 25).

## Running it again

```
npm install node-firebird@2.28.0 node-firebird-driver-native@3.7.1 node-firebird-driver-wire@0.0.1-beta.4
node bench.js setup  127.0.0.1 3050 C:/data/bench.fdb SYSDBA password.txt
node bench.js nf     127.0.0.1 3050 C:/data/bench.fdb SYSDBA password.txt
node bench.js native 127.0.0.1 3050 C:/data/bench.fdb SYSDBA password.txt C:/path/to/fbclient.dll
node bench.js wire   127.0.0.1 3050 C:/data/bench.fdb SYSDBA password.txt
```

The password is read from a file, so that it is not on a command line. `setup` creates the database, which must not exist yet. The native driver compiles an addon at install and needs a C++ compiler.
