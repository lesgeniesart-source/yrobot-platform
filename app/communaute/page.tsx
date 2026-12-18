
"use client";

import Chatbot from "@/components/Chatbot";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type Discussion = {
  id: string;
  title: string;
  content: string;
  category: string;
  author_id: string;
  created_at: string;
  author?: {
    username: string;
    full_name: string | null;
  };
};

type Comment = {
  id: string;
  discussion_id: string;
  author_id: string;
  content: string;
  created_at: string;
  author?: {
    username: string;
    full_name: string | null;
  };
};

const categories = [
  "Toutes",
  "Automatique",
  "Robotique",
  "Mécatronique",
  "CAO 2D/3D",
  "Programmation",
  "Aéronautique et spatial",
  "Autres",
];

export default function CommunautePage() {
  const [user, setUser] = useState<User | null>(null);
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Automatique");

  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Gestion des commentaires
  const [openComments, setOpenComments] = useState<string | null>(null);
  const [comments, setComments] = useState<Record<string, Comment[]>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [loadingComments, setLoadingComments] = useState(false);
  const [submittingComment, setSubmittingComment] = useState(false);

  // Chargement des discussions
  const loadDiscussions = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error: discussionsError } = await supabase
      .from("discussions")
      .select("id, title, content, category, author_id, created_at")
      .order("created_at", { ascending: false });

    if (discussionsError) {
      setError(
        "Impossible de charger les discussions : " +
          discussionsError.message
      );
      setLoading(false);
      return;
    }

    const rows = data ?? [];
    const authorIds = [...new Set(rows.map((item) => item.author_id))];

    let profiles: {
      id: string;
      username: string;
      full_name: string | null;
    }[] = [];

    if (authorIds.length > 0) {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("id, username, full_name")
        .in("id", authorIds);

      if (!profileError && profileData) {
        profiles = profileData;
      }
    }

    const formatted: Discussion[] = rows.map((item) => {
      const profile = profiles.find((p) => p.id === item.author_id);

      return {
        ...item,
        author: profile
          ? {
              username: profile.username,
              full_name: profile.full_name,
            }
          : undefined,
      };
    });

    setDiscussions(formatted);
    setLoading(false);
  }, []);

  // Initialisation de l'utilisateur et du forum
  useEffect(() => {
    let mounted = true;

    async function initialize() {
      const { data } = await supabase.auth.getSession();

      if (mounted) {
        setUser(data.session?.user ?? null);
        await loadDiscussions();
      }
    }

    initialize();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadDiscussions]);

  // Chargement des commentaires d'une discussion
  async function loadComments(discussionId: string) {
    setLoadingComments(true);
    setError("");

    const { data, error: commentsError } = await supabase
      .from("comments")
      .select("id, discussion_id, author_id, content, created_at")
      .eq("discussion_id", discussionId)
      .order("created_at", { ascending: true });

    if (commentsError) {
      setError(
        "Impossible de charger les commentaires : " +
          commentsError.message
      );
      setLoadingComments(false);
      return;
    }

    const rows = data ?? [];
    const authorIds = [...new Set(rows.map((item) => item.author_id))];

    let profiles: {
      id: string;
      username: string;
      full_name: string | null;
    }[] = [];

    if (authorIds.length > 0) {
      const { data: profileData } = await supabase
        .from("profiles")
        .select("id, username, full_name")
        .in("id", authorIds);

      profiles = profileData ?? [];
    }

    const formatted: Comment[] = rows.map((item) => {
      const profile = profiles.find((p) => p.id === item.author_id);

      return {
        ...item,
        author: profile
          ? {
              username: profile.username,
              full_name: profile.full_name,
            }
          : undefined,
      };
    });

    setComments((previous) => ({
      ...previous,
      [discussionId]: formatted,
    }));

    setLoadingComments(false);
  }

  // Publication d'un commentaire
  async function handleCommentSubmit(
    e: React.FormEvent<HTMLFormElement>,
    discussionId: string
  ) {
    e.preventDefault();

    if (!user) {
      setError("Connectez-vous pour commenter.");
      return;
    }

    const commentContent = commentDrafts[discussionId]?.trim() ?? "";

    if (commentContent.length < 2) {
      setError("Votre commentaire doit contenir au moins 2 caractères.");
      return;
    }

    setSubmittingComment(true);
    setError("");
    setSuccess("");

    const { error: insertError } = await supabase
      .from("comments")
      .insert({
        discussion_id: discussionId,
        author_id: user.id,
        content: commentContent,
      });

    if (insertError) {
      setError(
        "Impossible de publier le commentaire : " +
          insertError.message
      );
      setSubmittingComment(false);
      return;
    }

    setCommentDrafts((previous) => ({
      ...previous,
      [discussionId]: "",
    }));

    await loadComments(discussionId);

    setSubmittingComment(false);
    setSuccess("Votre commentaire a bien été publié.");
  }

  // Publication d'une discussion
  async function handlePublish(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!user) {
      setError("Connectez-vous pour publier une discussion.");
      return;
    }

    if (title.trim().length < 5 || content.trim().length < 10) {
      setError(
        "Le titre doit contenir au moins 5 caractères et le message 10 caractères."
      );
      return;
    }

    setPublishing(true);

    const { error: insertError } = await supabase
      .from("discussions")
      .insert({
        title: title.trim(),
        content: content.trim(),
        category,
        author_id: user.id,
      });

    setPublishing(false);

    if (insertError) {
      setError("La publication a échoué : " + insertError.message);
      return;
    }

    setTitle("");
    setContent("");
    setCategory("Automatique");
    setShowForm(false);
    setSuccess("Votre publication a bien été ajoutée.");

    await loadDiscussions();
  }

  const visibleDiscussions =
    selectedCategory === "Toutes"
      ? discussions
      : discussions.filter(
          (discussion) => discussion.category === selectedCategory
        );

  return (
    <main className="min-h-screen bg-white text-[#101812]">

      {/* HERO */}
      <section className="bg-[#101812] px-6 py-16 text-white md:px-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-[0.25em] text-green-500">
            COMMUNAUTÉ YROBOT
          </p>

          <div className="mt-5 grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <h1 className="text-4xl font-bold md:text-6xl">
                Apprendre.
                <br />
                Partager.
                <br />
                Construire ensemble.
              </h1>
            </div>

            <div>
              <p className="max-w-xl leading-8 text-gray-300">
                Un espace d'échange pour les étudiants, ingénieurs et passionnés
                d'automatique, de robotique, de mécatronique et de technologie.
              </p>

              <button
                onClick={() => {
                  setShowForm(true);
                  setError("");
                  setSuccess("");
                }}
                className="mt-6 bg-green-600 px-7 py-4 font-semibold text-white transition hover:bg-green-500"
              >
                Nouvelle publication +
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FORUM */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:px-16 md:py-20">

        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-bold tracking-widest text-green-700">
              ESPACE COMMUNAUTAIRE
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Discussions techniques
            </h2>

            <p className="mt-3 text-gray-600">
              Posez vos questions, partagez vos connaissances et présentez vos projets.
            </p>
          </div>

          <div className="text-sm text-gray-500">
            {discussions.length} publication(s)
          </div>
        </div>

        {/* CONNEXION */}
        {!user && (
          <div className="mt-8 flex flex-col justify-between gap-4 border border-green-200 bg-green-50 p-5 md:flex-row md:items-center">
            <div>
              <h3 className="font-bold">Vous souhaitez participer ?</h3>

              <p className="mt-1 text-sm text-gray-600">
                Connectez-vous ou créez un compte pour publier dans le forum.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/communaute/connexion"
                className="bg-[#101812] px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
              >
                Se connecter
              </Link>

              <Link
                href="/communaute/inscription"
                className="border border-[#101812] px-5 py-3 text-sm font-semibold hover:border-green-700 hover:text-green-700"
              >
                Créer un compte
              </Link>
            </div>
          </div>
        )}

        {/* FORMULAIRE DE PUBLICATION */}
        {showForm && (
          <div className="mt-8 border border-gray-200 bg-[#F8FAF7] p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-bold">Créer une publication</h3>

              <button
                onClick={() => setShowForm(false)}
                className="text-sm text-gray-500 hover:text-red-600"
              >
                Fermer ×
              </button>
            </div>

            {!user ? (
              <div className="mt-5">
                <p className="text-gray-600">
                  Vous devez être connecté pour publier.
                </p>

                <Link
                  href="/communaute/connexion"
                  className="mt-4 inline-block bg-green-700 px-5 py-3 font-semibold text-white"
                >
                  Se connecter
                </Link>
              </div>
            ) : (
              <form onSubmit={handlePublish} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Titre de la publication
                  </label>

                  <input
                    type="text"
                    required
                    minLength={5}
                    maxLength={150}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Exemple : Comment régler un régulateur PID ?"
                    className="w-full border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Catégorie
                  </label>

                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600"
                  >
                    {categories
                      .filter((item) => item !== "Toutes")
                      .map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Votre message
                  </label>

                  <textarea
                    required
                    minLength={10}
                    maxLength={10000}
                    rows={6}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Décrivez votre question, votre idée ou votre projet..."
                    className="w-full resize-y border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={publishing}
                  className="bg-green-700 px-7 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-50"
                >
                  {publishing ? "Publication en cours..." : "Publier"}
                </button>
              </form>
            )}
          </div>
        )}

        {/* MESSAGES */}
        {error && (
          <p className="mt-6 border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </p>
        )}

        {success && (
          <p className="mt-6 border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            {success}
          </p>
        )}

        {/* FILTRES */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-gray-200 pb-5">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setSelectedCategory(item)}
              className={`px-4 py-2 text-sm font-medium transition ${
                selectedCategory === item
                  ? "bg-green-700 text-white"
                  : "border border-gray-200 text-gray-600 hover:border-green-600 hover:text-green-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* LISTE DES DISCUSSIONS */}
        <div className="mt-8 space-y-5">
          {loading ? (
            <div className="py-16 text-center text-gray-500">
              Chargement des discussions...
            </div>
          ) : visibleDiscussions.length === 0 ? (
            <div className="border border-dashed border-gray-300 px-6 py-16 text-center">
              <h3 className="text-xl font-bold">
                Aucune discussion pour le moment
              </h3>

              <p className="mt-3 text-gray-500">
                Soyez le premier à lancer un échange dans cette catégorie.
              </p>

              {user && (
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-6 bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800"
                >
                  Lancer une discussion
                </button>
              )}
            </div>
          ) : (
            visibleDiscussions.map((discussion) => (
              <article
                key={discussion.id}
                className="border border-gray-200 p-6 transition hover:border-green-600 hover:shadow-sm md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
                    {discussion.category}
                  </span>

                  <time className="text-xs text-gray-400">
                    {new Date(discussion.created_at).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </div>

                <h3 className="mt-5 text-xl font-bold md:text-2xl">
                  {discussion.title}
                </h3>

                <p className="mt-4 whitespace-pre-wrap leading-7 text-gray-600">
                  {discussion.content}
                </p>

                {/* AUTEUR ET COMMENTAIRES */}
                <div className="mt-6 border-t border-gray-100 pt-4">
                  <p className="text-sm text-gray-500">
                    Publié par{" "}
                    <span className="font-semibold text-[#101812]">
                      {discussion.author?.username ?? "Membre Yrobot"}
                    </span>
                  </p>

                  <button
                    onClick={async () => {
                      if (openComments === discussion.id) {
                        setOpenComments(null);
                      } else {
                        setOpenComments(discussion.id);
                        await loadComments(discussion.id);
                      }
                    }}
                    className="mt-4 text-sm font-semibold text-green-700 hover:text-green-800"
                  >
                    {openComments === discussion.id
                      ? "Masquer les commentaires"
                      : `Voir les commentaires${
                          comments[discussion.id]
                            ? ` (${comments[discussion.id].length})`
                            : ""
                        }`}
                  </button>

                  {/* ESPACE COMMENTAIRES */}
                  {openComments === discussion.id && (
                    <div className="mt-5 border-t border-gray-100 pt-5">
                      <h4 className="font-bold">Commentaires</h4>

                      {loadingComments ? (
                        <p className="mt-4 text-sm text-gray-500">
                          Chargement des commentaires...
                        </p>
                      ) : (
                        <div className="mt-4 space-y-4">
                          {(comments[discussion.id] ?? []).length === 0 ? (
                            <p className="text-sm text-gray-500">
                              Aucun commentaire pour le moment.
                            </p>
                          ) : (
                            (comments[discussion.id] ?? []).map((comment) => (
                              <div
                                key={comment.id}
                                className="border-l-2 border-green-600 bg-gray-50 p-4"
                              >
                                <div className="flex flex-wrap justify-between gap-2">
                                  <span className="text-sm font-semibold">
                                    {comment.author?.username ?? "Membre Yrobot"}
                                  </span>

                                  <time className="text-xs text-gray-400">
                                    {new Date(
                                      comment.created_at
                                    ).toLocaleDateString("fr-FR")}
                                  </time>
                                </div>

                                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-700">
                                  {comment.content}
                                </p>
                              </div>
                            ))
                          )}
                        </div>
                      )}

                      {/* FORMULAIRE DE COMMENTAIRE */}
                      {user ? (
                        <form
                          onSubmit={(e) =>
                            handleCommentSubmit(e, discussion.id)
                          }
                          className="mt-5"
                        >
                          <textarea
                            required
                            minLength={2}
                            maxLength={3000}
                            rows={3}
                            value={commentDrafts[discussion.id] ?? ""}
                            onChange={(e) =>
                              setCommentDrafts((previous) => ({
                                ...previous,
                                [discussion.id]: e.target.value,
                              }))
                            }
                            placeholder="Écrivez votre commentaire..."
                            className="w-full border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-600"
                          />

                          <button
                            type="submit"
                            disabled={submittingComment}
                            className="mt-3 bg-green-700 px-5 py-3 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                          >
                            {submittingComment
                              ? "Envoi..."
                              : "Envoyer le commentaire"}
                          </button>
                        </form>
                      ) : (
                        <p className="mt-5 text-sm text-gray-600">
                          <Link
                            href="/communaute/connexion"
                            className="font-semibold text-green-700 hover:underline"
                          >
                            Connectez-vous
                          </Link>{" "}
                          pour commenter.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))
          )}
        </div>

        {/* ACTUALISATION */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={loadDiscussions}
            disabled={loading}
            className="border border-gray-300 px-6 py-3 text-sm font-semibold transition hover:border-green-700 hover:text-green-700 disabled:opacity-50"
          >
            Actualiser les discussions
          </button>
        </div>
      </section>

      {/* BAS DE PAGE */}
      <section className="bg-[#F4F7F3] px-6 py-16 md:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="font-bold tracking-widest text-green-700">
            REJOINDRE YROBOT
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            La connaissance progresse par le partage.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-600">
            Retrouvez les tutoriels et les ressources Yrobot pour approfondir
            vos connaissances en sciences de l'ingénieur.
          </p>

          <a
            href="https://www.youtube.com/channel/UCxR_e4HE9lVysDjVIWQOr2w"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex bg-[#101812] px-7 py-4 font-semibold text-white transition hover:bg-green-700"
          >
            Accéder à la chaîne Yrobot →
          </a>
        </div>
      </section>

      {/*
      <section className="bg-[#F4F7F3] px-6 py-20 md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="font-bold tracking-widest text-green-700">
              YROBOT AI
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#101812] md:text-4xl">
              Votre assistant technique
            </h2>
            <p className="mt-4 max-w-2xl text-gray-600">
              Posez vos questions en automatique, robotique, MATLAB,
              aéronautique et mécatronique.
            </p>
          </div>

          <Chatbot />
           COLLER ICI TOUTE LA SECTION DU CHATBOT
        </div>
      </section>
      */}
    </main>
  );
}
