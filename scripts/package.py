"""Package only the distributable skill and plugin files; never include checkout state."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'dist'
OUT.mkdir(parents=True, exist_ok=True)
skill_files = sorted((ROOT / 'skills' / 'slopiquette').rglob('*'))
plugin_files = [ROOT / 'plugin.json', ROOT / 'LICENSE']
plugin_files += [ROOT / path / 'plugin.json' for path in ('.claude-plugin', '.codex-plugin', '.cursor-plugin')]
plugin_files += skill_files


def package(name, files, prefix, relative_to):
    with ZipFile(OUT / name, 'w', compression=ZIP_DEFLATED) as archive:
        for path in files:
            if path.is_file() and not path.is_symlink():
                archive.write(path, str(Path(prefix) / path.relative_to(relative_to)))
    with ZipFile(OUT / name) as archive:
        expected = {
            str(Path(prefix) / path.relative_to(relative_to)): path
            for path in files if path.is_file() and not path.is_symlink()
        }
        assert archive.testzip() is None
        assert set(archive.namelist()) == set(expected)
        for member, path in expected.items():
            assert archive.read(member) == path.read_bytes(), member
    print(name)


package('slopiquette-skill.zip', skill_files, 'slopiquette', ROOT / 'skills' / 'slopiquette')
package('slopiquette-plugin.zip', plugin_files, 'slopiquette', ROOT)
