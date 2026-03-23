"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: "",
  };

  public static getDerivedStateFromError(error: Error): State {
    if (error.name === "EducationalSafetyError" || error.name === "ContentFilterError") {
      return { hasError: true, errorMessage: error.message };
    }
    return { hasError: true, errorMessage: "An unexpected error occurred in the classroom." };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Classroom Error Caught:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 m-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-4 text-red-800">
          <AlertCircle className="mt-1 flex-shrink-0" />
          <div>
            <h2 className="font-semibold text-lg mb-1">Classroom Safety Alert</h2>
            <p className="text-sm opacity-90">{this.state.errorMessage}</p>
            <button
              className="mt-4 px-4 py-2 bg-red-100 text-red-900 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors"
              onClick={() => this.setState({ hasError: false, errorMessage: "" })}
            >
              Resume Learning
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
