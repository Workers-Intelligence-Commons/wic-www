# Reads an OpenTimestamps proof and prints the SHA-256 it timestamps, then "ok HEIGHT TIME" when a
# Bitcoin block holds it, "bad HEIGHT" when that block does not, or "pending" when no block is named
# yet. Blocks are read from blockstream.info, so no Bitcoin node is needed.
import json
import sys
import urllib.request

from opentimestamps.core.notary import BitcoinBlockHeaderAttestation
from opentimestamps.core.serialize import StreamDeserializationContext
from opentimestamps.core.timestamp import DetachedTimestampFile


def get(path):
    return urllib.request.urlopen(f"https://blockstream.info/api/{path}", timeout=30).read().decode()


with open(sys.argv[1], "rb") as proof:
    detached = DetachedTimestampFile.deserialize(StreamDeserializationContext(proof))

blocks = [(att.height, msg) for msg, att in detached.timestamp.all_attestations() if isinstance(att, BitcoinBlockHeaderAttestation)]
if not blocks:
    print(detached.file_digest.hex(), "pending")
    sys.exit(0)

height, commitment = min(blocks)
block = json.loads(get(f"block/{get(f'block-height/{height}')}"))
held = bytes.fromhex(block["merkle_root"])[::-1] == commitment
print(detached.file_digest.hex(), "ok" if held else "bad", height, block["timestamp"] if held else "")
