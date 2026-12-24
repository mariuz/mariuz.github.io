connect 'localhost/3055:bench' user 'SYSDBA' password 'benchpw1';
create table bench_t (id bigint not null primary key, name varchar(40), val double precision, created timestamp);
create table bench_w (id bigint not null primary key, name varchar(40), val double precision, created timestamp);
commit;
set term ^;
execute block as declare i int = 1; begin
 while (i <= 200000) do begin
  insert into bench_t values (:i, 'name of row ' || :i, :i * 1.5, dateadd(:i second to timestamp '2026-01-01 00:00:00'));
  i = i + 1;
 end
end^
set term ;^
commit;
select count(*) from bench_t;
