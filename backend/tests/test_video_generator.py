import sys
import tempfile
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app.services.image_processor import generate_black_silhouette
from app.services.video_generator import generate_reveal_video, render_reveal_text_layer


def test_render_reveal_text_layer():
    """
    Verifies that the Pokémon reveal text layer generates a valid RGBA numpy array.
    """
    text_np = render_reveal_text_layer("Ash Ketchum", 1080, 1920)
    assert isinstance(text_np, np.ndarray)
    assert text_np.shape == (1920, 1080, 4)
    # Ensure there are non-transparent text pixels rendered
    assert np.any(text_np[:, :, 3] > 0)


@pytest.mark.parametrize("font_style", ["solid", "hollow"])
@pytest.mark.parametrize(
    ("name", "drawable_name"),
    [
        ("Charizard", "CHARIZARD"),
        ("Iğdır Şişli", "IGDIR SISLI"),
        ("S\u0327is\u0327li", "SISLI"),  # Ş typed as S plus a separate cedilla
    ],
)
def test_reveal_text_uses_base_letter_for_missing_glyphs(name, drawable_name, font_style):
    """
    Verifies that letters absent from the bundled fonts never render as empty boxes.
    """
    actual = render_reveal_text_layer(name, font_style=font_style)
    expected = render_reveal_text_layer(drawable_name, font_style=font_style)
    assert np.array_equal(actual, expected)


@pytest.mark.parametrize("font_style", ["solid", "hollow"])
def test_reveal_text_keeps_supported_accents(font_style):
    """
    Verifies that accented letters the bundled fonts can draw keep their accents.
    """
    accented = render_reveal_text_layer("Üöçé", font_style=font_style)
    plain = render_reveal_text_layer("Uoce", font_style=font_style)
    assert not np.array_equal(accented, plain)


def test_generate_reveal_video(sample_transparent_image):
    """
    Verifies that MoviePy video synthesis produces a non-empty MP4 file.
    """
    silhouette = generate_black_silhouette(sample_transparent_image)
    with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as tmp:
        out_path = Path(tmp.name)

    try:
        res = generate_reveal_video(
            transparent_img=sample_transparent_image,
            silhouette_img=silhouette,
            person_name="Charizard",
            output_path=out_path,
        )
        assert res.exists()
        assert res.stat().st_size > 1000
    finally:
        if out_path.exists():
            out_path.unlink()
