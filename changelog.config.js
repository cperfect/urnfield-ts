/**
 * conventional-changelog config, loaded by `npm run changelog` via `--config`.
 *
 * Uses the conventionalcommits preset with its default type list, plus a "Dependencies" section so that
 * Dependabot bumps (`chore(deps)`, `chore(deps-dev)`, `ci(deps)`, see .github/dependabot.yml) are listed in
 * the changelog while other `chore`/`ci` commits stay hidden.
 *
 * The preset picks the FIRST entry matching a commit's type (and scope, when the entry has one), so the
 * scoped dependency entries must come before the generic `chore`/`ci` entries.
 */
export default {
  // conventional-changelog reads history with `git log --no-merges` by default, but the Release workflow tags
  // main after merging a PR, so release tags sit on merge commits. With merges excluded the tag is never seen,
  // `-r 0` cannot split history at it, and every earlier release collapses into the newest section. Include
  // merges (null = neither --merges nor --no-merges); "Merge pull request ..." headers have no conventional
  // type, so they are not rendered.
  gitRawCommitsOpts: { merges: null },
  options: {
    preset: {
      name: 'conventionalcommits',
      types: [
        { type: 'feat', section: 'Features' },
        { type: 'feature', section: 'Features' },
        { type: 'fix', section: 'Bug Fixes' },
        { type: 'perf', section: 'Performance Improvements' },
        { type: 'revert', section: 'Reverts' },
        { type: 'chore', scope: 'deps', section: 'Dependencies' },
        { type: 'chore', scope: 'deps-dev', section: 'Dependencies' },
        { type: 'ci', scope: 'deps', section: 'Dependencies' },
        { type: 'docs', section: 'Documentation', hidden: true },
        { type: 'style', section: 'Styles', hidden: true },
        { type: 'chore', section: 'Miscellaneous Chores', hidden: true },
        { type: 'refactor', section: 'Code Refactoring', hidden: true },
        { type: 'test', section: 'Tests', hidden: true },
        { type: 'build', section: 'Build System', hidden: true },
        { type: 'ci', section: 'Continuous Integration', hidden: true },
      ],
    },
  },
};
