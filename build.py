# Stamps the shared navigation bar and footer onto each page.
# Run "python3 build.py" after editing anything in pages/.
import pathlib
NAV = [("index.html", "Home"), ("about.html", "About"), ("things-to-do.html", "Things to Do"),
       ("local-cuisine.html", "Local Cuisine"), ("visitor-information.html", "Visitor Information"),
       ("credits.html", "Credits")]
CURVE = '<svg class="curve" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70 V40 Q360 0 720 30 T1440 20 V70Z"/></svg>'
def shell(fname, title, body):
    links = "".join(
        f'<li class="nav-item"><a class="nav-link{" active" if f == fname else ""}" href="{f}"{" aria-current=\"page\"" if f == fname else ""}>{n}</a></li>'
        for f, n in NAV)
    foot = "".join(f'<li><a href="{f}">{n}</a></li>' for f, n in NAV)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<script>document.documentElement.classList.add("js")</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Bidor River Railway Bridge</title>
<meta name="description" content="A visitor guide to the Bidor River Railway Bridge in Bidor, Perak, Malaysia.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700;1,800&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="vendor/bootstrap.min.css">
<link rel="stylesheet" href="vendor/bootstrap-icons.min.css">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<div class="progress-line" aria-hidden="true"></div>
<a class="skip" href="#main">Skip to content</a>
<nav class="navbar navbar-expand-lg fixed-top site-nav" aria-label="Main">
  <div class="container">
    <a class="navbar-brand" href="index.html">
      <span class="brand-mark"><i class="bi bi-train-front-fill"></i></span>
      <span>Bidor River Bridge<small>Bidor, Perak</small></span>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Open menu"><i class="bi bi-list fs-4"></i></button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto gap-lg-1">{links}</ul>
    </div>
  </div>
</nav>
<main id="main">
{body.replace("{{CURVE}}", CURVE)}
</main>
<footer class="site-footer">
  {CURVE}
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-5">
        <a class="navbar-brand mb-3" href="index.html"><span class="brand-mark"><i class="bi bi-train-front-fill"></i></span><span>Bidor River Bridge<small>Bidor, Perak</small></span></a>
        <p class="mb-0">A visitor guide to the Bidor River Railway Bridge. A student project for PBW2073 Technical Writing, Universiti Malaysia Sarawak.</p>
      </div>
      <div class="col-6 col-lg-3">
        <h4>Explore</h4>
        <ul class="list-unstyled mb-0">{foot}</ul>
      </div>
      <div class="col-6 col-lg-4">
        <h4>Plan ahead</h4>
        <ul class="list-unstyled mb-0">
          <li><a href="visitor-information.html#transport"><i class="bi bi-signpost-2 me-2"></i>Getting there</a></li>
          <li><a href="visitor-information.html#emergency"><i class="bi bi-telephone me-2"></i>Emergency contacts</a></li>
          <li><a href="visitor-information.html#climate"><i class="bi bi-cloud-sun me-2"></i>Climate</a></li>
          <li><a href="credits.html"><i class="bi bi-camera me-2"></i>Image and media credits</a></li>
        </ul>
      </div>
    </div>
    <div class="bottom d-flex flex-wrap justify-content-between gap-2">
      <span>Bidor River Railway Bridge visitor guide</span>
      <span>Map data from OpenStreetMap contributors</span>
    </div>
  </div>
</footer>
<button class="to-top" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>
<script src="vendor/bootstrap.bundle.min.js"></script>
<script src="js/main.js"></script>
</body>
</html>
"""
for src in sorted(pathlib.Path("pages").glob("*.html")):
    title, body = src.read_text().split("\n", 1)
    pathlib.Path(src.name).write_text(shell(src.name, title.strip(), body))
    print("built", src.name)
