from __future__ import annotations

import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

from library import renditions
from library.server import MEDIA_RANGE_MAX_BYTES, parse_byte_range


def _make(dest: Path, vcodec: list[str], audio: bool = True) -> Path:
    args = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-f", "lavfi", "-i", "testsrc=size=320x240:rate=30:duration=1",
    ]
    if audio:
        args += ["-f", "lavfi", "-i", "sine=frequency=440:duration=1", "-c:a", "aac"]
    args += vcodec + ["-pix_fmt", "yuv420p", str(dest)]
    subprocess.run(args, check=True)
    return dest


@unittest.skipUnless(shutil.which("ffmpeg") and shutil.which("ffprobe"), "needs ffmpeg")
class DirectPlaybackTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = Path(tempfile.mkdtemp())

    def tearDown(self) -> None:
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_iphone_style_hevc_mov_plays_without_conversion(self) -> None:
        mov = _make(self.tmp / "IMG_0001.MOV", ["-c:v", "libx265", "-tag:v", "hvc1", "-x265-params", "log-level=error"])
        self.assertTrue(renditions.direct_playable(mov))
        self.assertEqual(renditions.write_playback(mov, self.tmp / "playback.mp4"), "not-applicable")
        self.assertFalse((self.tmp / "playback.mp4").exists())

    def test_h264_mov_plays_without_conversion(self) -> None:
        mov = _make(self.tmp / "clip.mov", ["-c:v", "libx264"])
        self.assertTrue(renditions.direct_playable(mov))

    def test_forced_playback_converts_when_the_browser_could_not(self) -> None:
        mov = _make(self.tmp / "IMG_0002.MOV", ["-c:v", "libx265", "-tag:v", "hvc1", "-x265-params", "log-level=error"])
        dest = self.tmp / "playback.mp4"
        self.assertEqual(renditions.write_playback(mov, dest, force=True), "ready")
        self.assertEqual(renditions._stream_codecs(dest)[0], "h264")

    def test_old_codec_still_converts(self) -> None:
        avi = _make(self.tmp / "old.avi", ["-c:v", "mpeg4"], audio=False)
        self.assertFalse(renditions.direct_playable(avi))


class RangeCapTests(unittest.TestCase):
    def test_open_range_is_parsed_whole_and_capped_by_the_sender(self) -> None:
        total = 500 * 1024 * 1024
        start, end = parse_byte_range("bytes=0-", total)
        self.assertEqual((start, end), (0, total - 1))
        self.assertLess(MEDIA_RANGE_MAX_BYTES, total)


if __name__ == "__main__":
    unittest.main()
