"""Shared helper for the Opening Phase data files."""


def E(id, t, kind, line, idea, wp, bp, key, vars_, trap, expert, replies):
    return {'id': id, 't': t, 'kind': kind, 'line': line, 'idea': idea, 'wp': wp, 'bp': bp,
            'key': key, 'vars': vars_, 'trap': trap, 'expert': expert, 'replies': replies}
