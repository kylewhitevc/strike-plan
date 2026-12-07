/**
 * The whole argument, in one import.
 *
 * Rule: every number carries a tag. sourced = public record, quoted = from an
 * offering file, a broker listing or a vendor, assumed = mine, unproven. The
 * bottom bar counts them, so the page cannot flatter itself.
 *
 * The copy is split by section into the files below; this barrel re-exports all
 * of it, so every component still reads from one place.
 */

export * from "./sources";
export * from "./acquisition";
export * from "./operators";
export * from "./floor";
export * from "./money";
export * from "./hall";
