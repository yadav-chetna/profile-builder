from logging.config import fileConfig

from alembic import context

from profile_builder_server.database import get_engine

if context.config.config_file_name is not None:
    fileConfig(context.config.config_file_name)

# Set this to the models' metadata when the first tables are added, so Alembic
# can generate migrations from them.
target_metadata = None


def run_migrations_offline() -> None:
    """Print the SQL without connecting, for `alembic upgrade head --sql`."""
    context.configure(
        url=get_engine().url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    with get_engine().connect() as connection:
        context.configure(connection=connection, target_metadata=target_metadata)

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
