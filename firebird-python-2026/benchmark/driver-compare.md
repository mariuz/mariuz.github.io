Environment: Python 3.12.3, Linux-6.18.58.1-microsoft-standard-WSL2-x86_64-with-glibc2.39, 8 CPUs; firebirdsql 1.5.1; firebird-driver 2.1.2 with libfbclient Firebird 5.0 (LI-V6.3.4.1812). Median of 5 runs after 1 warm-up (min–max in brackets); times in ms, lower is better. *ratio* = firebirdsql time / native time.

#### Firebird 3.0.14 (port 13053)

| Test | firebirdsql | native | ratio | firebirdsql CPU | native CPU |
|---|---:|---:|---:|---:|---:|
| connect + attach + detach | 50.6 (41.3–341) | 106 (82.6–131) | 0.48× | 3.8 | 4.0 |
| round trip ×1000 | 996 (939–1,432) | 416 (379–547) | 2.40× | 470 | 120 |
| fetch 10,000 rows | 358 (334–2,392) | 323 (313–344) | 1.11× | 309 | 296 |
| fetch 100,000 rows | 3,779 (3,458–3,940) | 3,464 (3,077–3,724) | 1.09× | 3,416 | 3,149 |
| fetch 100,000 rows, firebird-driver without fbadmin's adapter | | 2,853 (2,652–2,949) | | | 2,726 |
| insert 5,000 rows (params) | 4,084 (3,624–4,315) | 4,462 (4,270–4,563) | 0.92× | 1,503 | 1,983 |
| BLOB write 1 MB | 1,572 (1,274–6,990) | 729 (708–891) | 2.16× | 339 | 5.7 |
| BLOB read 1 MB | 197 (188–303) | 42.3 (36.4–49.2) | 4.67× | 164 | 7.0 |
| BLOB write 10 MB | 9,648 (9,157–10,964) | 4,060 (3,674–4,672) | 2.38× | 1,729 | 47.8 |
| BLOB read 10 MB | 2,189 (1,905–2,409) | 109 (99.0–114) | 20.14× | 1,892 | 40.8 |
| metadata load (352 objects) | 2,499 (2,231–3,590) | 2,377 (2,125–2,532) | 1.05× | 1,192 | 1,081 |
| backup stream to local file | 3,409 (2,332–4,641) | 1,691 (1,097–1,915) | 2.02× | 1,659 | 146 |

Backup size 9.2 MB. Wire: firebirdsql: encrypted=TRUE, compressed=FALSE; native: encrypted=TRUE, compressed=FALSE.

Correctness: 8 of 8 type groups serialize identically.

#### Firebird 4.0.7 (port 13054)

| Test | firebirdsql | native | ratio | firebirdsql CPU | native CPU |
|---|---:|---:|---:|---:|---:|
| connect + attach + detach | 44.4 (34.9–73.7) | 44.3 (31.1–58.7) | 1.00× | 5.5 | 4.3 |
| round trip ×1000 | 942 (901–1,040) | 338 (317–403) | 2.79× | 442 | 113 |
| fetch 10,000 rows | 463 (449–651) | 794 (775–854) | 0.58× | 428 | 757 |
| fetch 100,000 rows | 4,853 (4,603–4,944) | 8,497 (8,334–8,890) | 0.57× | 4,512 | 8,192 |
| fetch 100,000 rows, firebird-driver without fbadmin's adapter | | 8,294 (7,736–8,568) | | | 7,713 |
| insert 5,000 rows (params) | 3,654 (3,128–20,415) | 5,067 (4,512–5,460) | 0.72× | 1,372 | 2,078 |
| BLOB write 1 MB | 887 (665–1,148) | 615 (520–787) | 1.44× | 119 | 14.9 |
| BLOB read 1 MB | 84.2 (80.5–89.2) | 18.0 (16.8–21.8) | 4.68× | 57.3 | 5.1 |
| BLOB write 10 MB | 8,180 (7,806–8,409) | 7,713 (6,706–8,156) | 1.06× | 560 | 129 |
| BLOB read 10 MB | 712 (663–895) | 259 (119–348) | 2.75× | 573 | 122 |
| metadata load (352 objects) | 1,821 (1,712–1,853) | 2,163 (2,050–2,357) | 0.84× | 885 | 1,040 |
| backup stream to local file | 2,659 (2,199–3,085) | 2,837 (2,333–3,096) | 0.94× | 740 | 447 |

Backup size 13.2 MB. Wire: firebirdsql: encrypted=TRUE (ChaCha64), compressed=FALSE; native: encrypted=TRUE (ChaCha64), compressed=FALSE.

Correctness: 12 of 12 type groups serialize identically.

#### Firebird 5.0.4 (port 13050)

| Test | firebirdsql | native | ratio | firebirdsql CPU | native CPU |
|---|---:|---:|---:|---:|---:|
| connect + attach + detach | 34.3 (22.5–42.4) | 35.8 (20.4–68.4) | 0.96× | 4.1 | 3.2 |
| round trip ×1000 | 915 (855–1,096) | 328 (312–382) | 2.79× | 463 | 103 |
| fetch 10,000 rows | 473 (465–483) | 782 (772–806) | 0.60× | 428 | 748 |
| fetch 100,000 rows | 4,638 (4,598–4,833) | 8,059 (7,936–8,148) | 0.58× | 4,361 | 7,689 |
| fetch 100,000 rows, firebird-driver without fbadmin's adapter | | 8,045 (7,631–8,125) | | | 7,377 |
| insert 5,000 rows (params) | 3,753 (2,612–4,198) | 4,533 (4,450–5,263) | 0.83× | 1,238 | 2,091 |
| BLOB write 1 MB | 1,063 (986–1,191) | 406 (287–424) | 2.62× | 157 | 7.1 |
| BLOB read 1 MB | 263 (73.1–456) | 56.4 (52.1–66.3) | 4.66× | 217 | 22.1 |
| BLOB write 10 MB | 7,120 (4,518–8,997) | 4,842 (4,273–6,625) | 1.47× | 708 | 62.1 |
| BLOB read 10 MB | 667 (630–704) | 113 (99.4–123) | 5.91× | 534 | 41.7 |
| metadata load (352 objects) | 1,614 (1,567–1,859) | 1,638 (1,571–2,143) | 0.99× | 889 | 884 |
| backup stream to local file | 2,683 (2,163–3,720) | 1,446 (971–2,152) | 1.86× | 889 | 215 |

Backup size 13.1 MB. Wire: firebirdsql: encrypted=TRUE (ChaCha64), compressed=FALSE; native: encrypted=TRUE (ChaCha64), compressed=FALSE.

Correctness: 12 of 12 type groups serialize identically.

#### Firebird 6.0.0 (port 13056)

| Test | firebirdsql | native | ratio | firebirdsql CPU | native CPU |
|---|---:|---:|---:|---:|---:|
| connect + attach + detach | 65.7 (51.5–77.7) | 61.9 (46.1–285) | 1.06× | 4.2 | 3.6 |
| round trip ×1000 | 956 (804–1,018) | 326 (302–1,868) | 2.94× | 496 | 101 |
| fetch 10,000 rows | 493 (471–698) | 833 (784–974) | 0.59× | 445 | 780 |
| fetch 100,000 rows | 4,815 (4,634–5,111) | 7,840 (7,663–8,468) | 0.61× | 4,483 | 7,551 |
| fetch 100,000 rows, firebird-driver without fbadmin's adapter | | 7,460 (7,408–7,892) | | | 7,208 |
| insert 5,000 rows (params) | 3,269 (3,141–4,045) | 4,650 (4,419–4,863) | 0.70× | 1,348 | 2,329 |
| BLOB write 1 MB | 640 (591–735) | 358 (242–368) | 1.79× | 92.7 | 34.3 |
| BLOB read 1 MB | 127 (97.0–157) | 83.9 (71.3–112) | 1.51× | 100 | 28.6 |
| BLOB write 10 MB | 6,256 (4,004–6,811) | 2,587 (2,209–3,577) | 2.42× | 606 | 235 |
| BLOB read 10 MB | 614 (608–634) | 465 (172–546) | 1.32× | 503 | 224 |
| metadata load (352 objects) | 2,491 (2,329–3,463) | 2,128 (2,026–3,552) | 1.17× | 1,111 | 919 |
| backup stream to local file | 2,365 (1,607–2,753) | 1,504 (1,290–1,759) | 1.57× | 722 | 90.1 |

Backup size 13.1 MB. Wire: firebirdsql: encrypted=TRUE (ChaCha64), compressed=FALSE; native: encrypted=TRUE (ChaCha64), compressed=FALSE.

Correctness: 12 of 12 type groups serialize identically.

