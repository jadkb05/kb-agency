import { FormEvent, useState } from "react";
import { site } from "../config/site";
import { useReveal } from "../hooks/useReveal";

// Etats possibles de l'envoi du formulaire
type Statut = "repos" | "envoi" | "succes" | "erreur";

export default function ContactSection() {
  const ref = useReveal<HTMLElement>();
  const [statut, setStatut] = useState<Statut>("repos");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const nom = data.get("name") as string;
    const entreprise = data.get("company") as string;
    const tel = data.get("phone") as string;
    const email = data.get("email") as string;
    const projet = data.get("message") as string;

    // Si une vraie cle Web3Forms est configuree, on envoie directement par internet
    const cleValide = site.web3formsKey && site.web3formsKey !== "VOTRE_CLE_ICI";

    if (cleValide) {
      setStatut("envoi");
      setMessage("");
      try {
        const reponse = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: site.web3formsKey,
            subject: "Nouvelle demande de devis — " + nom,
            from_name: "Site KB Agency",
            name: nom,
            entreprise: entreprise,
            telephone: tel,
            email: email,
            message: projet,
          }),
        });
        const resultat = await reponse.json();
        if (resultat.success) {
          setStatut("succes");
          setMessage("Message envoyé ! On vous recontacte sous 24-48h.");
          form.reset();
        } else {
          setStatut("erreur");
          setMessage("Une erreur est survenue. Vous pouvez nous appeler directement au " + site.phone + ".");
        }
      } catch {
        setStatut("erreur");
        setMessage("Connexion impossible. Vous pouvez nous appeler directement au " + site.phone + ".");
      }
    } else {
      // Pas de cle : on ouvre le logiciel mail du visiteur (methode de secours honnete)
      const sujet = "Demande de devis - " + nom;
      const corps =
        "Nom : " + nom + "\n" +
        "Entreprise : " + entreprise + "\n" +
        "Telephone : " + tel + "\n" +
        "Email : " + email + "\n\n" +
        "Message :\n" + projet;
      window.location.href =
        "mailto:" + site.email + "?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);
      setStatut("succes");
      setMessage("Votre logiciel mail va s'ouvrir — cliquez sur « Envoyer » pour finaliser.");
      setTimeout(() => setStatut("repos"), 6000);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-[100px] bg-navy-gradient text-white reveal" ref={ref}>
      <div className="section-container">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
          <div>
            <h2 className="font-display text-3xl sm:text-[42px] font-extrabold text-white mb-5 leading-tight">
              On démarre quand vous voulez
            </h2>
            <p className="text-lg text-white/70 mb-10 leading-relaxed">
              Transmettez-nous vos informations, on s'occupe du reste. Réponse rapide garantie.
            </p>

            <div className="space-y-6">
              <a href={site.phoneHref} className="flex items-center gap-4 group">
                <div className="w-[54px] h-[54px] rounded-[14px] bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                  <PhoneSvg />
                </div>
                <div>
                  <p className="text-[13px] text-white/50">Téléphone</p>
                  <p className="font-display font-semibold text-lg group-hover:text-kb-gold-light transition-colors">
                    {site.phone}
                  </p>
                </div>
              </a>
              <a href={site.emailHref} className="flex items-center gap-4 group">
                <div className="w-[54px] h-[54px] rounded-[14px] bg-white/8 border border-white/10 flex items-center justify-center shrink-0">
                  <MailSvg />
                </div>
                <div>
                  <p className="text-[13px] text-white/50">Email</p>
                  <p className="font-display font-semibold text-lg group-hover:text-kb-gold-light transition-colors">
                    {site.email}
                  </p>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-[20px] p-8 sm:p-10 shadow-card-strong text-kb-navy">
            <form onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField label="Votre nom" name="name" placeholder="Jean Dupont" required />
                <FormField label="Votre entreprise" name="company" placeholder="Dupont Bâtiment" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField label="Téléphone" name="phone" type="tel" placeholder="06 12 34 56 78" required />
                <FormField label="Email" name="email" type="email" placeholder="jean@exemple.com" required />
              </div>
              <div className="mb-5">
                <label htmlFor="message" className="block font-display font-medium text-sm mb-2">
                  Votre projet en quelques mots
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Je suis artisan et je souhaite un site pour présenter mon activité..."
                  className="w-full px-4 py-3.5 border-[1.5px] border-kb-border rounded-[10px] bg-kb-cream text-[15px] focus:outline-none focus:border-kb-gold focus:bg-white transition-colors resize-y min-h-[110px]"
                />
              </div>
              <button type="submit" disabled={statut === "envoi"} className="btn-gold w-full justify-center disabled:opacity-70">
                {statut === "envoi" ? "Envoi en cours..." : "Envoyer ma demande"}
              </button>

              {/* Message de retour honnete selon le resultat reel */}
              {statut === "succes" && (
                <p className="flex items-center justify-center gap-2 text-center text-[14px] font-medium text-green-600 mt-4">
                  <CheckSvg /> {message}
                </p>
              )}
              {statut === "erreur" && (
                <p className="text-center text-[14px] font-medium text-red-600 mt-4">{message}</p>
              )}
              {statut === "repos" && (
                <p className="text-center text-[13px] text-kb-gray-light mt-4">Réponse sous 24-48h. Sans engagement.</p>
              )}
              {statut === "envoi" && (
                <p className="text-center text-[13px] text-kb-gray-light mt-4">Envoi de votre demande...</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="mb-5">
      <label htmlFor={name} className="block font-display font-medium text-sm mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3.5 border-[1.5px] border-kb-border rounded-[10px] bg-kb-cream text-[15px] focus:outline-none focus:border-kb-gold focus:bg-white transition-colors"
      />
    </div>
  );
}

function PhoneSvg() {
  return (
    <svg className="w-6 h-6 text-kb-gold-light" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function MailSvg() {
  return (
    <svg className="w-6 h-6 text-kb-gold-light" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function CheckSvg() {
  return (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
