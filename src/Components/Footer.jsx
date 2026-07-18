const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 mt-8 sticky bottom-0">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Products Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;