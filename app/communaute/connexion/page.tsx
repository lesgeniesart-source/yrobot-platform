
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function ConnexionPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleConnexion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/communaute");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#F4F7F3] px-6 py-20 text-[#101812]">
      <div className="mx-auto max-w-md bg-white p-8 shadow-sm md:p-10">
        <p className="font-bold tracking-widest text-green-700">
          COMMUNAUTÉ YROBOT
        </p>

        <h1 className="mt-4 text-3xl font-bold">
          Connexion
        </h1>

        <p className="mt-3 text-gray-600">
          Connectez-vous pour participer aux échanges de la communauté.
        </p>

        <form onSubmit={handleConnexion} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block font-medium">
              Adresse e-mail
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              placeholder="exemple@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block font-medium">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
              placeholder="Votre mot de passe"
            />
          </div>

          {error && (
            <p className="bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-600 disabled:opacity-50"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Pas encore de compte ?{" "}
          <Link
            href="/communaute/inscription"
            className="font-semibold text-green-700 hover:underline"
          >
            Créer un compte
          </Link>
        </p>
      </div>
    </main>
  );
}
