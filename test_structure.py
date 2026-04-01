import os

def test_package_json_exists():
    assert os.path.exists("package.json")

def test_vite_config_exists():
    assert os.path.exists("vite.config.js")

def test_index_html_exists():
    assert os.path.exists("index.html")

def test_src_main_exists():
    assert os.path.exists("src/main.jsx")

def test_src_app_exists():
    assert os.path.exists("src/App.jsx")

def test_src_app_css_exists():
    assert os.path.exists("src/App.css")

def test_src_components_dir_exists():
    assert os.path.isdir("src/components")
