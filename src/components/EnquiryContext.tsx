import { createContext, useContext } from 'react';

export type EnquiryContextValue = {
  /** Open the Quick Enquiry slide-over, optionally with a service ("Weddings::Sangeet") pre-selected. */
  openEnquiry: (service?: string) => void;
};

export const EnquiryContext = createContext<EnquiryContextValue>({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);
