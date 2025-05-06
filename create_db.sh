#!/usr/bin/env bash
#
# Gets a db set up with some sample data.
# 

sqlite3 ./db.sqlite < sql/drop.sql
sqlite3 ./db.sqlite < sql/build.sql
sqlite3 ./db.sqlite < sql/values.sql

sqlite3 ./db.sqlite < sql/facility_insert.sql