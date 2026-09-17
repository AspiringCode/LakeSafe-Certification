const publicFocusClassName =
  "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#FA961C]";

export const publicPrimaryActionClassName =
  `inline-flex min-h-11 items-center justify-center rounded-md bg-[#043D2D] px-5 font-semibold text-white transition-[background-color,color,transform] duration-200 ease-out hover:bg-[#FA961C] hover:text-[#043D2D] active:translate-y-px ${publicFocusClassName}`;

export const publicSecondaryActionClassName =
  `inline-flex min-h-11 items-center justify-center rounded-md border-2 border-[#038893] bg-white px-5 font-semibold text-[#046664] transition-[background-color,border-color,color,transform] duration-200 ease-out hover:border-[#FA961C] hover:bg-[#FA961C] hover:text-[#043D2D] active:translate-y-px ${publicFocusClassName}`;

export const publicTextLinkClassName =
  `font-semibold text-[#046664] underline decoration-[#AED8CE] decoration-2 underline-offset-4 transition-[color,decoration-color,transform] duration-200 ease-out hover:text-[#043D2D] hover:decoration-[#FA961C] active:translate-y-px ${publicFocusClassName}`;
