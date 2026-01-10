import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
      {/* رقم 404 كبير */}
      <h1 className="text-9xl font-extrabold text-indigo-600 tracking-widest">
        404
      </h1>

      {/* شريط صغير جمالي فوق الرقم */}
      <div className="bg-indigo-500 text-white px-2 text-sm rounded rotate-12 absolute shadow-lg">
        Page Introuvable
      </div>

      {/* النصوص التوضيحية */}
      <div className="mt-8 text-center">
        <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Oups ! Il n'y a rien ici.
        </h3>
        <p className="text-gray-600 mb-8 text-lg">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>

        {/* زر العودة للرئيسية */}
        <Link
          to="/"
          className="relative inline-block text-sm font-medium text-indigo-600 group active:text-indigo-500 focus:outline-none focus:ring"
        >
          <span className="absolute inset-0 transition-transform translate-x-0.5 translate-y-0.5 bg-indigo-600 group-hover:translate-y-0 group-hover:translate-x-0"></span>
          <span className="relative block px-8 py-3 bg-gray-900 border border-current text-white">
            Retour à l'accueil
          </span>
        </Link>
      </div>
    </div>
  );
}
