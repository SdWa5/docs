"""Exercise the real clone script with a git that only notes how it was called."""

import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest


SCRIPT = Path(__file__).resolve().parents[1] / "scripts/clone-siblings.sh"


class CloneSiblingsTest(unittest.TestCase):
    def setUp(self):
        scratch = tempfile.TemporaryDirectory()
        self.addCleanup(scratch.cleanup)
        self.root = Path(scratch.name) / "docs"
        # The script finds the repository from its own place, so it runs from a copy.
        self.script = self.root / ".github/scripts/clone-siblings.sh"
        self.script.parent.mkdir(parents=True)
        shutil.copyfile(SCRIPT, self.script)
        self.calls = Path(scratch.name) / "calls"
        self.calls.touch()
        git = Path(scratch.name) / "bin/git"
        git.parent.mkdir()
        git.write_text("""#!/bin/sh
echo "$PWD $GIT_CONFIG_NOSYSTEM $GIT_CONFIG_GLOBAL $GIT_TERMINAL_PROMPT $*" >> "$CALLS"
exit "${GIT_STATUS:-0}"
""")
        git.chmod(0o755)
        self.env = dict(os.environ, PATH=f"{git.parent}:{os.environ['PATH']}", CALLS=str(self.calls))

    def clone(self, *folders):
        """Runs the script and returns its exit status and the calls of git."""
        run = subprocess.run(["bash", str(self.script), *folders], cwd="/", env=self.env, check=False)
        return run.returncode, self.calls.read_text().splitlines()

    def test_all_six_come_without_an_argument(self):
        status, calls = self.clone()
        self.assertEqual(status, 0)
        self.assertEqual([call.split()[-2:] for call in calls], [
            ["https://github.com/SdWa5/vps.git", "sdwa5-vps"],
            ["https://github.com/SdWa5/3d.git", "sdwa5-3d"],
            ["https://github.com/SdWa5/dsp.git", "sdwa5-dsp"],
            ["https://github.com/SdWa5/xdj-rr.git", "sdwa5-xdj-rr"],
            ["https://github.com/SdWa5/banksync.git", "sdwa5-banksync"],
            ["https://github.com/SdWa5/dolibarr-pmtools.git", "sdwa5-pmtools"],
        ])

    def test_clones_land_in_the_repository_and_use_no_credentials(self):
        status, calls = self.clone("sdwa5-3d")
        self.assertEqual(status, 0)
        self.assertEqual(calls, [
            f"{self.root} 1 /dev/null 0 -c credential.helper= -c http.extraheader= "
            "clone --quiet --depth 1 --no-tags https://github.com/SdWa5/3d.git sdwa5-3d",
        ])

    def test_a_folder_that_exists_stays_as_it_is(self):
        (self.root / "sdwa5-vps").mkdir()
        status, calls = self.clone("sdwa5-vps", "sdwa5-dsp")
        self.assertEqual(status, 0)
        self.assertEqual([call.split()[-1] for call in calls], ["sdwa5-dsp"])

    def test_a_failed_clone_ends_the_run(self):
        self.env["GIT_STATUS"] = "128"
        status, calls = self.clone("sdwa5-vps", "sdwa5-dsp")
        self.assertEqual(status, 128)
        self.assertEqual(len(calls), 1)


if __name__ == "__main__":
    unittest.main()
