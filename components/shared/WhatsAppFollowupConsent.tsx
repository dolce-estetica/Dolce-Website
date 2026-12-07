export default function WhatsAppFollowupConsent() {
  return (
    <label className="flex items-start gap-3 text-sm leading-5 text-gray-700">
      <input
        type="checkbox"
        name="whatsappFollowupRequested"
        className="mt-0.5 h-4 w-4 shrink-0 accent-dolce-green"
      />
      <span>I agree to receive WhatsApp messages from my Dolce Estetica coordinator about this enquiry.</span>
    </label>
  );
}
