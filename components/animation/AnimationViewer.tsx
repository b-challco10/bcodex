"use client";

interface Props {
  src?: string;
  html?: string;
  css?: string;
  js?: string;
}

export default function AnimationViewer({
  src,
  html,
  css,
  js,
}: Props) {
  const isDatabaseProject =
    html !== undefined || css !== undefined || js !== undefined;

  const srcDoc = isDatabaseProject
    ? `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <style>
    html,
    body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 600px;
      overflow: hidden;
    }

    * {
      box-sizing: border-box;
    }

    ${css || ""}
  </style>
</head>

<body>
  ${html || ""}

  <script>
    ${js || ""}
  </script>
</body>
</html>
`
    : undefined;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
      <iframe
        src={src}
        srcDoc={srcDoc}
        title="Vista previa de la animación"
        className="block h-[600px] w-full border-0"
        loading="eager"
        allow="autoplay"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
}