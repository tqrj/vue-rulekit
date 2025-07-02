# Vue.js RuleKit

> Vibe code Vue applications with confidence 🧑‍💻

## Installation

For an optimal experience, please follow the steps below to set up Vue RuleKit in your project.

1. [Setup](#setup)
2. [Initialize the project](#initializate-the-project)
3. [Recommended tools](#recommended-tools)

### Setup

To keep things simple and adaptable, you have direct access to all the rules. You can either copy or link them.

#### Copying the rules

> [!TIP]
> Since RuleKit is still in early access, **it is recommended to copy** the rules to your project instead of linking them.
> This will make your life easier while RuleKit evolves and it's also much easier to setup and to commit them to git.

This version allows you to:

- 👍 Modify the rules directly in your project
- 👍 Share them with your teammates who **also purchased RuleKit**
- 👍 Copy with one single command

But has some limitations:

- 👎 You need to copy the rules to each project
- 👎 You need to keep the rules updated manually each time you update RuleKit

Directly copy the `PROJECT/*` files to your project:

```bash
cp -r PROJECT/* ~/my-project/
```

This assumes you have the same folder structure as the repository. Adapt the files after copying if needed, **you can even ask Claude/Cursor/Copilot to move them for you**.

<details>
  <summary>
    <h4>Linking the rules</h4>
  </summary>

**Not recommended except for testing purposes.**

This version allows you to:

- 👍 Modify the rules directly in your project
- 👍 Applies to all projects that link the rules
- 👍 Keep the rules updated automatically by running `git pull` in vue-rulekit

But has some limitations:

- 👎 If the format of rules for agents evolve, updating the repository may break your agent workflow
- 👎 All team members need to have the same linked folder
- 👎 Requires absolute paths for symbolic links
- 👎 Cannot be committed to git

```bash
cd ~/my-project
ln -s <absolute-path-to-vue-rulekit>/PROJECT/.claude ~/my-project/.claude
```

Example:

If I want to add the rules to a project called `rulekit-landing` in my home directory (`~/`) and I have cloned _vue-rulekit_ in my home directory, I would do the following:

```bash
ln -s ~/vue-rulekit/PROJECT/.claude ~/rulekit-landing/.claude
```

</details>

## Recommended tools

Here are some recommended tools that might be used by the rules.

### Command line tools

- [`magick` (previously `convert`)](https://imagemagick.org/) - For image manipulation `brew install imagemagick`
- [`cwebp`](https://developers.google.com/speed/webp) - For WebP image format `brew install webp`

### MCP servers

Add the following MCP servers globally so they can be used in all your projects:

- **Playwright**: Browser automation for visual testing and UI interactions

  ```sh
  # claude code
  claude mcp add 'playwright' npx @playwright/mcp@latest
  ```

## Resources

Here are some resources I recommend you to check out **and fully read** (no AI summaries, please):

- [Claude best practices](https://www.anthropic.com/engineering/claude-code-best-practices): This will give you a good understanding on how to organize rules for Claude Code, how to add custom commands, and how to improve your prompts.

## Roadmap

- [ ] Nuxt Best Practices
- [ ] Support for Cursor (It's currently possible to ask Cursor to migrate the rules for you)
- [ ] Testing Components best practices
- [ ] VueUse most used composables
