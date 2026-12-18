
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function InscriptionPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleInscription(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    setLoading(true);

    const { data, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: username.trim(),
          full_name: fullName.trim(),
        },
      },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (data.session) {
      router.push("/communaute");
      router.refresh();
      return;
    }

    setMessage(
      "Compte créé. Consultez votre boîte e-mail pour confirmer votre inscription."
    );
  }

  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F4F7F3] px-4 py-8 text-[#101812] md:px-8">
      <section className="w-full max-w-3xl rounded-xl border border-gray-200 bg-white p-6 shadow-md md:p-9">

        <div className="mb-7 text-center">
          <p className="text-sm font-bold tracking-[0.2em] text-green-700">
            COMMUNAUTÉ YROBOT
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Créer un compte
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Rejoignez une communauté dédiée à l'ingénierie et à la technologie.
          </p>
        </div>

        <form onSubmit={handleInscription} className="space-y-5">

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Nom complet
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                placeholder="Votre nom complet"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Nom d'utilisateur
              </label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={30}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                placeholder="Exemple : yrobot23"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Adresse e-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                placeholder="exemple@email.com"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Mot de passe
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                placeholder="8 caractères minimum"
              />
            </div>

          </div>

          {error && (
            <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-green-700 px-6 py-3.5 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Création du compte..." : "Créer mon compte"}
          </button>

        </form>

        <div className="mt-6 border-t border-gray-100 pt-5 text-center text-sm text-gray-600">
          Déjà membre ?{" "}
          <Link
            href="/communaute/connexion"
            className="font-semibold text-green-700 hover:underline"
          >
            Se connecter
          </Link>
        </div>

      </section>
    </main>
  );
}
