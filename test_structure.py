from pathlib import Path


ROOT = Path(__file__).resolve().parent


def read_text(path):
    return (ROOT / path).read_text(encoding="utf-8")


def test_package_json_exists():
    assert (ROOT / "package.json").exists()


def test_vite_config_exists():
    assert (ROOT / "vite.config.js").exists()


def test_index_html_exists():
    assert (ROOT / "index.html").exists()


def test_src_main_exists():
    assert (ROOT / "src/main.jsx").exists()


def test_src_app_exists():
    assert (ROOT / "src/App.jsx").exists()


def test_src_app_css_exists():
    assert (ROOT / "src/App.css").exists()


def test_src_components_dir_exists():
    assert (ROOT / "src/components").is_dir()


def test_hero_jsx_exists():
    assert (ROOT / "src/components/Hero.jsx").exists()


def test_hero_css_exists():
    assert (ROOT / "src/components/Hero.css").exists()


def test_src_prediction_jsx_exists():
    assert (ROOT / "src/components/Prediction.jsx").exists()


def test_src_prediction_css_exists():
    assert (ROOT / "src/components/Prediction.css").exists()


def test_app_wires_core_sections():
    app_text = read_text("src/App.jsx")
    assert "<Hero />" in app_text
    assert "<Prediction />" in app_text
    assert "Singularity Forecast Console" in app_text
    assert "From Idea to Inflection Point" in app_text
    assert "The question is no longer whether change is coming." in app_text


def test_prediction_component_defines_multiple_models():
    prediction_text = read_text("src/components/Prediction.jsx")
    assert "Ray Kurzweil" in prediction_text
    assert "Conservative AI" in prediction_text
    assert "Aggressive AGIs" in prediction_text
    assert "calculateTimeLeft" in prediction_text


def test_readme_documents_verified_commands():
    readme_text = read_text("README.md")
    assert "npm install" in readme_text
    assert "npm run dev" in readme_text
    assert "npm run build" in readme_text
    assert "python -m pytest" in readme_text
