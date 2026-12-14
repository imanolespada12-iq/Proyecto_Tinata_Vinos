// dibujo de botella pintada con el color del vino
export default function Botella37svg({ color37vino = "#6c0716" }) {
  return (
    <svg className="botella37dibujo" viewBox="0 0 60 200" aria-hidden="true" focusable="false">
      <path d="M24 4h12v40c0 8 14 14 14 34v110a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V78c0-20 14-26 14-34Z" fill={color37vino} />
      <path d="M24 4h12v14H24z" fill="#1a0a0c" opacity=".55" />
      <rect x="10" y="104" width="40" height="52" fill="#f4efe7" />
      <rect x="16" y="118" width="28" height="2" fill="#251b1c" opacity=".5" />
      <rect x="19" y="126" width="22" height="2" fill="#251b1c" opacity=".3" />
      <path d="M17 60c-3 6-3 14-3 22v80" stroke="#fff" strokeOpacity=".25" strokeWidth="3" fill="none" />
    </svg>
  );
}
