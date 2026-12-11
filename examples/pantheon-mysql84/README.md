# Pantheon MySQL 8.4 Example

This example exists primarily to test the following documentation:

* [Pantheon Recipe - MySQL 8.4](https://docs.lando.dev/plugins/pantheon/config.html#mysql-8-4)

This is a local-only example and requires no Pantheon credentials. Install this checkout's npm dependencies and the MySQL service plugin (`lando plugin-add @lando/mysql@1.6.0`) before running it.

## Start up tests

Run the following commands to get up and running with this example.

```bash
# Should start the Pantheon MySQL 8.4 recipe without remote credentials
lando start
```

## Verification commands

Run the following commands to validate things are rolling as they should.

```bash
# Should use the Pantheon PHP 8.4 appserver
lando php -v | grep 'PHP 8.4'

# Should query the running MySQL 8.4 server and its Pantheon defaults via PDO
lando php verify.php server

# Should create an InnoDB table with inherited utf8mb4 collation and two Unicode rows
lando php verify.php seed

# Should dump and restore both Unicode rows through the local pull/push client helper
lando exec appserver -- bash /app/verify-local-sync.sh

# Should export and import real rows through the recipe db-export and db-import tooling
bash verify-roundtrip.sh
```

## Destroy tests

Run the following commands to trash this app like nothing ever happened.

```bash
# Should destroy only this example's containers, network, and data
lando destroy -y

# Should remove any interrupted round-trip artifact
rm -f .mysql84-roundtrip.sql .mysql84-roundtrip.sql.gz
```
