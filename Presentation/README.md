# suspencyy

A multi-page career roadmap site for Dipanshu Singh Pal (B.Tech CSE, Lovely Professional University), built with plain HTML, CSS and JavaScript. No build step and no dependencies.

## Pages

Home, About me, Dream CV, Goals, Skills, Skill gaps, Roadmap, Projects and Action plan. Pages switch with a colour-wipe transition and are linked by the URL hash (`#skills`, `#roadmap`, and so on).

## Structure

```
index.html          page shell
css/styles.css      all styles and motion
js/data.js          page list, colours, skills, levels and skill gaps
js/pages.js         one template function per page
js/app.js           router, page transition and scroll reveal
assets/logos/*.svg  skill logos
```

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Edit your content

- Skill levels: `js/data.js`, in `SKILL_GROUPS`. Each skill is `[name, level 0–4, note, ...]`; 0 shows "On my CV", 1 Beginner, 2 Developing, 3 Intermediate, 4 Advanced.
- Colours: the CSS variables at the top of `css/styles.css` and `PAGE_COLORS` in `js/data.js`.

## Credits

Logos come from the Devicon, Simple Icons and Material Design Icons sets and belong to their respective owners.
