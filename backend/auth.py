import bcrypt


def hash_password(password):

    password = password[:72]

    return bcrypt.hashpw(
        password.encode(),
        bcrypt.gensalt()
    ).decode()


def verify_password(password, hashed_password):

    password = password[:72]

    return bcrypt.checkpw(
        password.encode(),
        hashed_password.encode()
    )
