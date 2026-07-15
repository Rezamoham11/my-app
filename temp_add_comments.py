from pathlib import Path

root = Path('src')


def make_title(path: Path) -> str:
    rel = path.relative_to(root).as_posix()
    name = path.stem.replace('-', ' ').replace('_', ' ')
    if path.name == 'main.jsx':
        return 'Application entry point'
    if rel.startswith('data/'):
        return f"{name.title()} data"
    if rel.startswith('pages/'):
        return f"{name.title()} page"
    if rel.startswith('components/home/'):
        return f"{name.title()} section"
    if rel.startswith('components/ui/'):
        return f"{name.title()} UI component"
    if rel.startswith('components/commons/about/'):
        return f"{name.title()} about component"
    if rel.startswith('components/commons/articles/'):
        return f"{name.title()} article component"
    if rel.startswith('components/commons/courses/'):
        return f"{name.title()} course component"
    if rel.startswith('components/commons/instructor/'):
        return f"{name.title()} instructor component"
    if rel.startswith('Layouts/'):
        return f"{name.title()} layout"
    if rel.startswith('routes/'):
        return f"{name.title()} router"
    if rel.startswith('context/'):
        return f"{name.title()} context"
    if rel.startswith('hooks/'):
        return f"{name.title()} hook"
    return f"{name.title()} module"


def make_description(path: Path) -> str:
    rel = path.relative_to(root).as_posix()
    if rel.startswith('data/'):
        return 'Contains shared data used across the application.'
    if rel.startswith('pages/'):
        return 'Defines a single page view for the application.'
    if rel.startswith('components/home/'):
        return 'Renders a reusable section for the home page.'
    if rel.startswith('components/ui/'):
        return 'Provides a reusable UI building block.'
    if rel.startswith('components/commons/about/'):
        return 'Handles the about page content and presentation.'
    if rel.startswith('components/commons/articles/'):
        return 'Displays article-related UI elements.'
    if rel.startswith('components/commons/courses/'):
        return 'Renders course-related UI elements.'
    if rel.startswith('components/commons/instructor/'):
        return 'Renders instructor-related UI elements.'
    if rel.startswith('Layouts/'):
        return 'Defines the main layout structure for the app.'
    if rel.startswith('routes/'):
        return 'Configures the application routes.'
    if rel.startswith('context/'):
        return 'Provides shared state through React context.'
    if rel.startswith('hooks/'):
        return 'Contains custom hooks used by the app.'
    if path.name == 'main.jsx':
        return 'Bootstraps the React application.'
    return 'Contains application logic and presentation.'


for path in sorted(root.rglob('*')):
    if path.suffix not in {'.js', '.jsx'}:
        continue
    text = path.read_text(encoding='utf-8')
    stripped = text.lstrip('\ufeff').lstrip()
    if stripped.startswith('/**') or stripped.startswith('/*') or stripped.startswith('//'):
        continue
    header = f"/**\n * {make_title(path)}\n * {make_description(path)}\n */\n\n"
    if stripped.startswith('/** @format */'):
        text = text.replace('/** @format */', header.rstrip(), 1)
    else:
        text = header + text.lstrip('\ufeff')
    path.write_text(text, encoding='utf-8')
