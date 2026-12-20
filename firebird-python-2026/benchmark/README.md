# The benchmark and the Firebird 6 checks of "Firebird and Python in 2026"

These files are the full output behind pages 14 and 16 of the book
[Firebird and Python in 2026](https://mariuz.github.io/firebird-python-2026/). Everything was run on
20 December 2026 on one computer. It is one run on one machine, not a study.

## Setup

- Ubuntu 24.04 under WSL2 on Windows 11, 8 CPUs, Python 3.12.3.
- Servers: the official Docker images `firebirdsql/firebird:3` (3.0.14), `:4` (4.0.7), `:5` (5.0.4) and
  `:6-snapshot` (6.0.0.2610, pulled that day), default settings, reached over loopback.
  Wire encryption on, wire compression off.
- Drivers from PyPI: firebirdsql 1.5.1 and firebird-driver 2.1.2, the second with the client library of
  Firebird 5.0.4 (`libfbclient.so.2` from the official release archive).

## The benchmark

- `driver-compare.md`, `driver-compare.json`: the output of
  [`scripts/driver-compare.py`](https://github.com/mariuz/fbadmin/blob/59f1373/scripts/driver-compare.py)
  of fbadmin, at commit 59f1373, with its default settings (one warm-up, five measured runs, the median).
  Both drivers are called through fbadmin's connection layer, so the native numbers include fbadmin's adapter
  and the firebirdsql numbers include fbadmin's fixes for that driver.

```
python scripts/driver-compare.py --ports 13053,13054,13050,13056 \
    --fbclient build/firebird-embedded/lib/libfbclient.so.2 --json driver-compare.json --md driver-compare.md
```

BLOB writes are slow for both drivers in this run: the servers write to a virtual disk.

## The Firebird 6 checks

- `fb6checks.py`: 21 small checks, made with each driver directly (no fbadmin code). After a failed check
  the script opens a new connection, so one failure cannot cause the next.
- `checks-firebird-6.0.0.2610.txt`, `checks-firebird-5.0.4.txt`, `checks-firebird-4.0.7.txt`: its output for
  the snapshot and, to tell new failures from old ones, for Firebird 5 and 4. The schema check fails on
  Firebird 4 and 5 for both drivers because schemas are new in Firebird 6.

```
python fb6checks.py 13056 /path/to/libfbclient.so.2
```

What they show: firebird-driver passed 21 of 21 on the Firebird 6 snapshot. firebirdsql passed 15: three
failures are new on Firebird 6 (binary parameters whose bytes are not valid text, for a BLOB and for an
OCTETS column, and reading text without a character set under a UTF8 connection), and three happen on
Firebird 4 and 5 as well (INT128 and NUMERIC(38) parameters above 64 bits are stored as wrong values
without an error; an OCTETS value with bytes that are not text cannot be read back).

Not done: firebirdsql's and firebird-driver's own test suites were not run in a way that gives a result,
nothing was measured over a real network, and nothing here was reported to either project.
