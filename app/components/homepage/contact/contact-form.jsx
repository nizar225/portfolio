"use client";
// @flow strict
import axios from "axios";
import { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";

function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [userInput, setUserInput] = useState({
    name: "",
    message: "",
  });



const handleSendMail = (e) => {
  e.preventDefault();



  const yourEmail = "mokharhadded3@gmail.com";

  // Subject & body
  const subject = encodeURIComponent(
    `Nouveau message de ${userInput.name}`
  );

  const body = encodeURIComponent(
    `${userInput.message}`
  );

  // Open email client
  window.location.href = `mailto:${yourEmail}?subject=${subject}&body=${body}`;
};

  return (
    <div>
      <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
        Contactez-moi
      </p>

      <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-3 lg:p-5">
        <p className="text-sm text-[#d3d8e8]">
          {"Si vous avez des questions ou des opportunités, n’hésitez pas à me contacter. Je suis ouvert à toute opportunité correspondant à mes compétences en développement Full-Stack (Angular, Spring Boot, Node.js)."}
        </p>

        <div className="mt-6 flex flex-col gap-4">

          <div className="flex flex-col gap-2">
            <label className="text-base">Votre nom :</label>
            <input
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] outline-0 px-3 py-2"
              type="text"
              maxLength="100"
              required={true}
              onChange={(e) =>
                setUserInput({ ...userInput, name: e.target.value })
              }
              value={userInput.name}
            />
          </div>


          <div className="flex flex-col gap-2">
            <label className="text-base">Votre message :</label>
            <textarea
              className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] outline-0 px-3 py-2"
              maxLength="500"
              name="message"
              required={true}
              onChange={(e) =>
                setUserInput({ ...userInput, message: e.target.value })
              }
              rows="4"
              value={userInput.message}
            />
          </div>

          <div className="flex flex-col items-center gap-3">


            <button
              className="flex items-center gap-1 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 md:px-12 py-2.5 md:py-3 text-xs md:text-sm font-medium uppercase tracking-wider text-white transition-all duration-200"
              role="button"
              onClick={handleSendMail}
              disabled={isLoading}
            >
              {isLoading ? (
                <span>Envoi en cours...</span>
              ) : (
                <span className="flex items-center gap-1">
                  Envoyer le message
                  <TbMailForward size={20} />
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm;