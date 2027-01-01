# Small helper that stamps the shared header and footer onto each page.
# Run "python3 build.py" after editing anything in pages/.
import pathlib
NAV = [("index.html", "Home"), ("about.html", "About"), ("things-to-do.html", "Things to Do"),
       ("local-cuisine.html", "Local Cuisine"), ("visitor-information.html", "Visitor Information"),
       ("credits.html", "Credits")]
def shell(fname, title, body):
    links = "".join(f'<li><a href="{f}"{" aria-current=\"page\"" if f == fname else ""}>{n}</a></li>' for f, n in NAV)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Bidor River Railway Bridge</title>
<meta name="description" content="A visitor guide to the Bidor River Railway Bridge in Bidor, Perak, Malaysia.">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="index.html">Bidor River <span>Railway Bridge</span></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Main"><ul>{links}</ul></nav>
  </div>
</header>
<main id="main">
{body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div>Bidor River Railway Bridge visitor guide. A student project for PBW2073 Technical Writing, UNIMAS.</div>
    <div><a href="credits.html">Image and media credits</a></div>
  </div>
</footer>
<button class="btn to-top" aria-label="Back to top">Top</button>
<script src="js/main.js"></script>
</body>
</html>
"""
for src in sorted(pathlib.Path("pages").glob("*.html")):
    title, body = src.read_text().split("\n", 1)
    pathlib.Path(src.name).write_text(shell(src.name, title.strip(), body))
    print("built", src.name)
