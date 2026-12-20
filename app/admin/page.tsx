
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

const SITE_URL = "https://yrobot-platform.vercel.app";

const CATEGORIES = {
  engineering: "Automatique et mécatronique",
  autocad: "CAO 2D/3D – AutoCAD",
} as const;

type Category = (typeof CATEGORIES)[keyof typeof CATEGORIES];

type DigitalItem = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  item_type: "resource" | "product";
  category: string | null;
  file_path: string | null;
  access_level: "account" | "paid";
  price: number | null;
  video_url: string | null;
  status: "draft" | "published";
  created_at: string;
};

const emptyForm = {
  title: "",
  description: "",
  itemType: "resource" as "resource" | "product",
  category: "" as Category | "",
  price: "0",
  videoUrl: "",
  status: "draft" as "draft" | "published",
};

function normalizeCategory(category: string | null): Category | "" {
  if (!category) return "";

  const value = category.toLowerCase();

  if (
    value.includes("autocad") ||
    value.includes("cao") ||
    value.includes("dessin technique")
  ) {
    return CATEGORIES.autocad;
  }

  if (
    value.includes("automatique") ||
    value.includes("mécatronique") ||
    value.includes("mecatronique") ||
    value.includes("matlab") ||
    value.includes("simulink") ||
    value.includes("robotique")
  ) {
    return CATEGORIES.engineering;
  }

  return "";
}

function createSlug(title: string) {
  return (
    title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") +
    "-" +
    Date.now()
  );
}

export default function AdminPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [items, setItems] = useState<DigitalItem[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentFilePath, setCurrentFilePath] = useState<string | null>(null);

  function updateForm<K extends keyof typeof emptyForm>(
    key: K,
    value: (typeof emptyForm)[K]
  ) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function getProductUrl(item: DigitalItem) {
    return `${SITE_URL}/ressources/${item.slug}`;
  }

  async function copyProductLink(item: DigitalItem) {
    const url = getProductUrl(item);

    try {
      await navigator.clipboard.writeText(url);
      setMessage(`Lien de « ${item.title} » copié.`);
      setError("");
    } catch {
      setError("Impossible de copier le lien. Sélectionne-le manuellement.");
    }
  }

  useEffect(() => {
    async function initialize() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/communaute/connexion");
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || !admin) {
        setError(
          `Accès administrateur refusé : ${
            adminError?.message ?? "Compte non autorisé."
          }`
        );
        setLoading(false);
        return;
      }

      await loadItems();
      setLoading(false);
    }

    initialize();
  }, [router]);

  async function loadItems() {
    const { data, error: loadError } = await supabase
      .from("digital_items")
      .select(
        "id, title, slug, description, item_type, category, file_path, access_level, price, video_url, status, created_at"
      )
      .order("created_at", { ascending: false });

    if (loadError) {
      setError(`Erreur de chargement : ${loadError.message}`);
      return;
    }

    setItems((data ?? []) as DigitalItem[]);
  }

  function resetForm() {
    setForm(emptyForm);
    setFile(null);
    setEditingId(null);
    setCurrentFilePath(null);

    const input = document.getElementById(
      "digital-file"
    ) as HTMLInputElement | null;

    if (input) input.value = "";
  }

  function startEditing(item: DigitalItem) {
    setError("");
    setMessage("");

    setEditingId(item.id);
    setCurrentFilePath(item.file_path);

    setForm({
      title: item.title,
      description: item.description ?? "",
      itemType: item.item_type,
      category: normalizeCategory(item.category),
      price: item.price == null ? "0" : String(item.price),
      videoUrl: item.video_url ?? "",
      status: item.status,
    });

    setFile(null);

    const input = document.getElementById(
      "digital-file"
    ) as HTMLInputElement | null;

    if (input) input.value = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/communaute/connexion");
  }

  async function previewFile(item: DigitalItem) {
    if (!item.file_path) {
      setError("Aucun fichier associé à ce contenu.");
      return;
    }

    setError("");
    setMessage("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Session expirée. Reconnecte-toi.");
      return;
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !admin) {
      setError("Accès administrateur refusé.");
      return;
    }

    const { data, error: storageError } = await supabase.storage
      .from("yrobot-digital")
      .createSignedUrl(item.file_path, 300);

    if (storageError || !data?.signedUrl) {
      setError(
        storageError?.message ?? "Impossible d'ouvrir le fichier."
      );
      return;
    }

    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!form.title.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }

    if (!form.category) {
      setError("Sélectionne obligatoirement une catégorie.");
      return;
    }

    if (!editingId && !file) {
      setError("Sélectionne un fichier à importer.");
      return;
    }

    const numericPrice = Number(form.price);

    if (
      form.itemType === "product" &&
      (!Number.isFinite(numericPrice) || numericPrice <= 0)
    ) {
      setError("Indique un prix valide pour le produit payant.");
      return;
    }

    setSaving(true);

    let uploadedFilePath: string | null = null;

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Session expirée. Reconnecte-toi.");
      }

      let newFilePath = currentFilePath;

      if (file) {
        const safeName = file.name
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-zA-Z0-9._-]/g, "-");

        newFilePath = `${user.id}/${Date.now()}-${safeName}`;

        const { error: uploadError } = await supabase.storage
          .from("yrobot-digital")
          .upload(newFilePath, file, {
            cacheControl: "3600",
            upsert: false,
          });

        if (uploadError) {
          throw new Error(
            `Erreur d'importation : ${uploadError.message}`
          );
        }

        uploadedFilePath = newFilePath;
      }

      const contentData = {
        title: form.title.trim(),
        description: form.description.trim() || null,
        item_type: form.itemType,
        category: form.category,
        file_path: newFilePath,
        access_level: form.itemType === "product" ? "paid" : "account",
        price: form.itemType === "product" ? numericPrice : null,
        currency: "EUR",
        video_url: form.videoUrl.trim() || null,
        status: form.status,
        updated_at: new Date().toISOString(),
      };

      if (editingId) {
        const { error: updateError } = await supabase
          .from("digital_items")
          .update(contentData)
          .eq("id", editingId);

        if (updateError) {
          throw new Error(
            `Erreur de modification : ${updateError.message}`
          );
        }

        if (file && currentFilePath) {
          const { error: removeError } = await supabase.storage
            .from("yrobot-digital")
            .remove([currentFilePath]);

          if (removeError) {
            setMessage(
              "Contenu modifié. Attention : l'ancien fichier n'a pas pu être supprimé."
            );
          }
        }

        if (!file) {
          setMessage("Contenu modifié avec succès.");
        } else {
          setMessage("Contenu et fichier modifiés avec succès.");
        }
      } else {
        const slug = createSlug(form.title);

        const { error: insertError } = await supabase
          .from("digital_items")
          .insert({
            ...contentData,
            slug,
            created_by: user.id,
          });

        if (insertError) {
          throw new Error(
            `Erreur d'enregistrement : ${insertError.message}`
          );
        }

        setMessage("Contenu ajouté avec succès.");
      }

      uploadedFilePath = null;
      resetForm();
      await loadItems();
    } catch (err) {
      if (uploadedFilePath) {
        await supabase.storage
          .from("yrobot-digital")
          .remove([uploadedFilePath]);
      }

      setError(
        err instanceof Error ? err.message : "Une erreur est survenue."
      );
    } finally {
      setSaving(false);
    }
  }

  async function changeStatus(item: DigitalItem) {
    setError("");
    setMessage("");

    const newStatus =
      item.status === "published" ? "draft" : "published";

    const { error: updateError } = await supabase
      .from("digital_items")
      .update({
        status: newStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", item.id);

    if (updateError) {
      setError(`Impossible de changer le statut : ${updateError.message}`);
      return;
    }

    setMessage(
      newStatus === "published"
        ? "Contenu publié avec succès."
        : "Contenu remis en brouillon."
    );

    await loadItems();
  }

  async function deleteItem(item: DigitalItem) {
    const confirmed = window.confirm(
      `Supprimer définitivement « ${item.title} » ?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    const { error: deleteError } = await supabase
      .from("digital_items")
      .delete()
      .eq("id", item.id);

    if (deleteError) {
      setError(`Erreur de suppression : ${deleteError.message}`);
      return;
    }

    let storageWarning = "";

    if (item.file_path) {
      const { error: storageError } = await supabase.storage
        .from("yrobot-digital")
        .remove([item.file_path]);

      if (storageError) {
        storageWarning =
          " Le fichier stocké n'a pas pu être supprimé.";
      }
    }

    if (editingId === item.id) {
      resetForm();
    }

    setMessage(`Contenu supprimé.${storageWarning}`);
    await loadItems();
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Vérification de l'accès...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F7F3] p-6 text-[#101812] md:p-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold tracking-widest text-green-700">
              YROBOT ADMINISTRATION
            </p>
            <h1 className="mt-2 text-3xl font-bold">
              Tableau de bord
            </h1>
            <p className="mt-2 text-gray-600">
              Gestion des ressources et produits numériques.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="border border-gray-300 bg-white px-5 py-3 font-medium hover:bg-gray-100"
          >
            Déconnexion
          </button>
        </header>

        {error && (
          <div className="mt-6 border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-6 border border-green-200 bg-green-50 p-4 text-green-800">
            {message}
          </div>
        )}

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="bg-white p-6 shadow-sm">
            <p className="text-gray-500">Contenus enregistrés</p>
            <p className="mt-2 text-3xl font-bold">{items.length}</p>
          </div>

          <div className="bg-white p-6 shadow-sm">
            <p className="text-gray-500">Ressources gratuites</p>
            <p className="mt-2 text-3xl font-bold">
              {items.filter((item) => item.item_type === "resource").length}
            </p>
          </div>

          <div className="bg-white p-6 shadow-sm">
            <p className="text-gray-500">Produits numériques</p>
            <p className="mt-2 text-3xl font-bold">
              {items.filter((item) => item.item_type === "product").length}
            </p>
          </div>
        </section>

        <section className="mt-10 bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-xl font-bold">
            {editingId ? "Modifier le contenu" : "Ajouter un contenu"}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {editingId
              ? "Modifie les informations, le fichier ou le statut."
              : "Renseigne les informations et importe ton fichier."}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Type de contenu
              </label>
              <select
                value={form.itemType}
                onChange={(e) =>
                  updateForm(
                    "itemType",
                    e.target.value as "resource" | "product"
                  )
                }
                className="w-full border border-gray-300 p-3"
              >
                <option value="resource">Ressource gratuite</option>
                <option value="product">Produit payant</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Titre *
              </label>
              <input
                required
                value={form.title}
                onChange={(e) => updateForm("title", e.target.value)}
                placeholder="Exemple : Guide complet AutoCAD"
                className="w-full border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => updateForm("description", e.target.value)}
                rows={4}
                placeholder="Présente le contenu..."
                className="w-full border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Catégorie *
              </label>

              <select
                required
                value={form.category}
                onChange={(e) =>
                  updateForm("category", e.target.value as Category | "")
                }
                className="w-full border border-gray-300 bg-white p-3"
              >
                <option value="" disabled>
                  Sélectionner une catégorie
                </option>
                <option value={CATEGORIES.engineering}>
                  Automatique et mécatronique
                </option>
                <option value={CATEGORIES.autocad}>
                  CAO 2D/3D – AutoCAD
                </option>
              </select>
            </div>

            {form.itemType === "product" && (
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Prix en euros *
                </label>
                <input
                  required
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => updateForm("price", e.target.value)}
                  className="w-full border border-gray-300 p-3"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Lien vidéo YouTube
              </label>
              <input
                type="url"
                value={form.videoUrl}
                onChange={(e) => updateForm("videoUrl", e.target.value)}
                placeholder="https://www.youtube.com/..."
                className="w-full border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Fichier {editingId ? "(facultatif)" : "*"}
              </label>
              <input
                id="digital-file"
                required={!editingId}
                type="file"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="w-full border border-gray-300 p-3"
              />
              <p className="mt-2 text-xs text-gray-500">
                {editingId
                  ? "Laisse vide pour conserver le fichier actuel."
                  : "Le fichier sera stocké dans le bucket privé yrobot-digital."}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Publication
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  updateForm(
                    "status",
                    e.target.value as "draft" | "published"
                  )
                }
                className="w-full border border-gray-300 p-3"
              >
                <option value="draft">Brouillon</option>
                <option value="published">Publié</option>
              </select>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-green-600 px-7 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
              >
                {saving
                  ? "Enregistrement..."
                  : editingId
                    ? "Enregistrer les modifications"
                    : "Enregistrer le contenu"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-gray-300 px-7 py-3 font-semibold hover:bg-gray-100"
                >
                  Annuler la modification
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="mt-10 bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-xl font-bold">Mes contenus</h2>

          {items.length === 0 ? (
            <p className="mt-5 text-gray-500">
              Aucun contenu enregistré pour le moment.
            </p>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead className="border-b bg-gray-50">
                  <tr>
                    <th className="p-3">Titre</th>
                    <th className="p-3">Catégorie</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Prix</th>
                    <th className="p-3">Statut</th>
                    <th className="p-3">Lien du produit</th>
                    <th className="p-3">Fichier et actions</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item) => {
                    const productUrl = getProductUrl(item);

                    return (
                      <tr key={item.id} className="border-b align-top">
                        <td className="p-3 font-medium">
                          {item.title}
                        </td>

                        <td className="p-3">
                          {normalizeCategory(item.category) || "À reclasser"}
                        </td>

                        <td className="p-3">
                          {item.item_type === "resource"
                            ? "Ressource gratuite"
                            : "Produit payant"}
                        </td>

                        <td className="p-3">
                          {item.price == null
                            ? "Gratuit"
                            : `${item.price} €`}
                        </td>

                        <td className="p-3">
                          <span
                            className={
                              item.status === "published"
                                ? "font-semibold text-green-700"
                                : "font-semibold text-orange-600"
                            }
                          >
                            {item.status === "published"
                              ? "Publié"
                              : "Brouillon"}
                          </span>
                        </td>

                        <td className="min-w-[280px] p-3">
                          <a
                            href={productUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block break-all font-medium text-blue-700 underline"
                          >
                            {productUrl}
                          </a>

                          <button
                            type="button"
                            onClick={() => copyProductLink(item)}
                            className="mt-3 border border-blue-700 px-3 py-2 font-semibold text-blue-700 hover:bg-blue-50"
                          >
                            Copier le lien
                          </button>
                        </td>

                        <td className="min-w-[250px] p-3">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => previewFile(item)}
                              className="border border-green-600 px-3 py-2 font-semibold text-green-700 hover:bg-green-50"
                            >
                              Voir le fichier
                            </button>

                            <button
                              type="button"
                              onClick={() => startEditing(item)}
                              className="border border-gray-300 px-3 py-2 hover:bg-gray-100"
                            >
                              Modifier
                            </button>

                            <button
                              type="button"
                              onClick={() => changeStatus(item)}
                              className="bg-green-600 px-3 py-2 text-white hover:bg-green-700"
                            >
                              {item.status === "published"
                                ? "Dépublier"
                                : "Publier"}
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteItem(item)}
                              className="bg-red-600 px-3 py-2 text-white hover:bg-red-700"
                            >
                              Supprimer
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
