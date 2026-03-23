export class EducationalSafetyError extends Error {
  constructor(public message: string, public code: string) {
    super(message);
    this.name = "EducationalSafetyError";
  }
}

export class ContentFilterError extends EducationalSafetyError {
  constructor(message: string = "This content violates our educational safety guidelines.") {
    super(message, "CONTENT_FILTER_VIOLATION");
    this.name = "ContentFilterError";
  }
}
