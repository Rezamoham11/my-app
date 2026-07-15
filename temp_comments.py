from pathlib import Path

root = Path('src')


def title_for(path: Path) -> str:
    rel = path.relative_to(root).as_posix()
    name = path.stem.replace('-', ' ').replace('_', ' ')
    if path.name == 'main.jsx':
        return 'Application entry point'
    if rel.startswith('data/'):
        return f'{name.title()} data'
    if rel.startswith('pages/'):
        return f'{name.title()} page'
    if rel.startswith('components/home/'):
        return f'{name.title()} section'
    if rel.startswith('components/ui/'):
        return f'{name.title()} UI component'
    if rel.startswith('components/commons/about/'):
        return f'{name.title()} about component'
    if rel.startswith('components/commons/articles/'):
        return f'{name.title()} article component'
    if rel.startswith('components/commons/courses/'):
        return f'{name.title()} course component'
    if rel.startswith('components/commons/instructor/'):
        return f'{name.title()} instructor component'
    if rel.startswith('Layouts/'):
        return f'{name.title()} layout'
    if rel.startswith('routes/'):
        return f'{name.title()} router'
    if rel.startswith('context/'):
        return f'{name.title()} context'
    if rel.startswith('hooks/'):
        return f'{name.title()} hook'
    return f'{name.title()} module'


def description_for(path: Path) -> str:
    rel = path.relative_to(root).as_posix()
    if rel.startswith('data/'):
        return 'Contains shared data used across the app.'
    if rel.startswith('pages/'):
        return 'Defines a single page view.'
    if rel.startswith('components/home/'):
        return 'Renders a reusable section on the home page.'
    if rel.startswith('components/ui/'):
        return 'Provides a reusable UI building block.'
    if rel.startswith('components/commons/about/'):
        return 'Handles the about page content and layout.'
    if rel.startswith('components/commons/articles/'):
        return 'Displays article-related UI elements.'
    if rel.startswith('components/commons/courses/'):
        return 'Renders course-related UI elements.'
    if rel.startswith('components/commons/instructor/'):
        return 'Renders instructor-related UI elements.'
    if rel.startswith('Layouts/'):
        return 'Defines the layouts used by the app.'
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
    if stripped.startswith('/**'):
        # Replace any existing format comment with a clearer header
        if stripped.startswith('/** @format */'):
            header = f"/**\n * {title_for(path)}\n * {description_for(path)}\n */\n\n/** @format */\n"
            text = text.replace('/** @format */', header, 1)
        else:
            header = f"/**\n * {title_for(path)}\n * {description_for(path)}\n */\n\n"
            text = header + text.lstrip('\ufeff')
    else:
        header = f"/**\n * {title_for(path)}\n * {description_for(path)}\n */\n\n"
        text = header + text.lstrip('\ufeff')
    path.write_text(text, encoding='utf-8')
