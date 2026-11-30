export function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

// The arrow plus a screen-reader note, for links that open in a new tab.
export function NewTabMark() {
  return (
    <>
      <ArrowIcon />
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}
