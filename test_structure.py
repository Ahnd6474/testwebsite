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

def test_hero_jsx_exists():
    assert os.path.exists("src/components/Hero.jsx")

def test_hero_css_exists():
    assert os.path.exists("src/components/Hero.css")

def test_src_prediction_jsx_exists():
    assert os.path.exists("src/components/Prediction.jsx")

def test_src_prediction_css_exists():
    assert os.path.exists("src/components/Prediction.css")
