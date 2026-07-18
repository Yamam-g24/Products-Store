const Loading = () => {
  return (
    <svg className="w-8 h-screen text-blue-600 animate-spin mx-auto mt-auto" viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
      />
      <line
        x1="50"
        y1="50"
        x2="50"
        y2="25"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="50"
        x2="75"
        y2="50"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Loading;
