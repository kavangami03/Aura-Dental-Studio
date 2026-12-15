/**
 * Shared Motion (motion/react) easing. Matches the --ease-out-expo token so CSS and Motion feel
 * identical.
 *
 * Use `m.*` components (not `motion.*`): <LazyMotion strict> in providers keeps the
 * Motion bundle small and throws if a full `motion.*` component sneaks in.
 */
export const ease = {
  out: [0.16, 1, 0.3, 1],
} as const;
