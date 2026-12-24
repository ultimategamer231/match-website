import { getFormText } from "@/lib/content";
import type { FormId } from "@/lib/forms/definitions";
import { deliveryMode } from "@/lib/forms/deliver";
import { InquiryForm } from "./InquiryForm";
import styles from "./FormPanel.module.css";

/** Light-blue panel holding one form, with the page's shared form text. */
export function FormPanel({ formId, notice }: { formId: FormId; notice?: React.ReactNode }) {
  const t = getFormText();
  return (
    <div className={styles.panel}>
      <InquiryForm
        formId={formId}
        notDelivered={deliveryMode() === "none"}
        notice={notice}
        text={{
          notDeliveredNotice: t.notDeliveredNotice,
          thankYouHeading: t.thankYouHeading,
          thankYouDelivered: t.thanks[formId].delivered,
          thankYouNotDelivered: t.thanks[formId].notDelivered,
          errorHeading: t.errorHeading,
          failed: t.failed,
          tooFast: t.tooFast,
          rateLimited: t.rateLimited,
          sendAnother: t.sendAnother,
          sending: t.sending,
        }}
      />
    </div>
  );
}
