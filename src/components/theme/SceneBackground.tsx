export function SceneBackground() {
  return (
    <div className="site-scene" aria-hidden="true">
      <div className="site-scene__image site-scene__image--atrium" />
      <div className="site-scene__image site-scene__image--day" />
      <div className="site-scene__image site-scene__image--night" />
      <div className="site-scene__overlay" />
    </div>
  );
}
