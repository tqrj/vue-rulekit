# Vue.js RuleKit

> Vibe code Vue applications with confidence 🧑‍💻

## Installation

### Setup

To keep things simple and adaptable, you have direct access to all the rules. You can either copy or link them.

#### Copying the rules

> [!TIP]
> Since RuleKit is still in early access, it is recommended to copy the rules to your project instead of linking them.
> This will make your life easier while RuleKit evolves.

This version allows you to:

- 👍 Modify the rules directly in your project
- 👍 Share them with your teammates who **also purchased RuleKit**

But has some limitations:

- 👎 You need to copy the rules to each project
- 👎 You need to keep the rules updated manually each time you update RuleKit

Directly copy the `project` folder to your project and rename it to `.cursor`:

```bash
cp -r project ~/my-project/.cursor
```

#### Linking the rules

This version allows you to:

- 👍 Modify the rules directly in your project
- 👍 Applies to all projects that link the rules
- 👍 Keep the rules updated automatically by running `git pull` in vue-rulekit

But has some limitations:

- 👎 If the format of rules for agents evolve, updating the repository may break your agent workflow
- 👎 All team members need to have the same linked folder

```bash
cd ~/my-project
ln -s <absolute-path-to-vue-rulekit>/project .cursor
```

Example:

If I want to add the rules to a project called `rulekit-landing` in my home directory (`~/`) and I have cloned _vue-rulekit_ in my home directory, I would do the following:

```bash
cd ~/rulekit-landing
ln -s ~/vue-rulekit/project .cursor
```

- Upcoming support for Claude

## Roadmap

-
