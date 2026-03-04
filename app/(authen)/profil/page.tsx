import type { User } from "@/types/user";
import Avatar from "@/components/media/Avatar";
import Titre from "@/components/typography/Titre";

const userMock: User = {
  id: "1",
  nom: "Jean Dupont",
  email: "jean.dupont@email.com",
  password: "motdepasse",
  role: "lecteur",
  avatarUrl: undefined,
};

export default function ProfilPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <Titre as="h1" className="mb-10">
        Mon profil
      </Titre>

      <div className="card border border-[var(--color-bordure)] bg-base-100">
        <div className="card-body">
          <div className="flex items-center gap-6">
            <Avatar src={userMock.avatarUrl} alt={userMock.nom} size="md" />
            <div>
              <h2 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[var(--color-encre)]">
                {userMock.nom}
              </h2>
              <p className="font-[family-name:var(--font-dm)] text-sm text-[var(--color-gris)]">
                {userMock.email}
              </p>
            </div>
          </div>

          <div className="divider" />

          <div className="space-y-4">
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text font-[family-name:var(--font-dm)] text-[var(--color-gris)]">
                  Nom complet
                </span>
              </div>
              <input
                type="text"
                defaultValue={userMock.nom}
                className="input input-bordered w-full font-[family-name:var(--font-dm)]"
                readOnly
              />
            </label>

            <label className="form-control w-full">
              <div className="label">
                <span className="label-text font-[family-name:var(--font-dm)] text-[var(--color-gris)]">
                  Adresse email
                </span>
              </div>
              <input
                type="email"
                defaultValue={userMock.email}
                className="input input-bordered w-full font-[family-name:var(--font-dm)]"
                readOnly
              />
            </label>
          </div>

          <div className="card-actions mt-6 justify-end">
            <button className="btn bg-[var(--color-accent)] border-[var(--color-accent)] text-white font-[family-name:var(--font-dm)] font-bold hover:bg-red-800">
              Modifier le profil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
