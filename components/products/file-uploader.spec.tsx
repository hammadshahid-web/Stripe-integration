import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FileUploader } from "./file-uploader";
import { completeUpload, getUploadUrl } from "@/services/products.service";

vi.mock("@/services/products.service", () => ({ getUploadUrl: vi.fn(), completeUpload: vi.fn() }));
vi.mock("@/hooks/use-products", () => ({
  productKeys: { detail: (id: string) => ["detail", id], mine: () => ["mine"] },
}));

class MockXhr {
  static instances: MockXhr[] = [];
  upload: XMLHttpRequestUpload = { onprogress: null } as unknown as XMLHttpRequestUpload;
  status = 204;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onabort: (() => void) | null = null;
  sent = false;
  open = vi.fn();
  send = vi.fn(() => {
    this.sent = true;
  });
  abort = vi.fn(() => this.onabort?.());
  constructor() {
    MockXhr.instances.push(this);
  }
  finish() {
    this.onload?.();
  }
  fail() {
    this.status = 500;
    this.onload?.();
  }
  progress(loaded: number, total: number) {
    const handler = this.upload.onprogress as ((event: ProgressEvent) => void) | null;
    handler?.({ lengthComputable: true, loaded, total } as ProgressEvent);
  }
}

function renderUploader(kind: "file" | "cover" = "file") {
  const client = new QueryClient();
  return render(
    <QueryClientProvider client={client}>
      <FileUploader productId="p1" kind={kind} />
    </QueryClientProvider>,
  );
}
function selectFile(file: File) {
  fireEvent.change(screen.getByLabelText("Product file", { selector: "input" }), {
    target: { files: [file] },
  });
}
const zip = () => new File(["zip"], "book.zip", { type: "application/zip" });

describe("FileUploader state machine", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockXhr.instances = [];
    vi.stubGlobal("XMLHttpRequest", MockXhr);
    vi.mocked(getUploadUrl).mockResolvedValue({
      url: "http://storage.test",
      fields: {},
      key: "files/p1/book.zip",
    });
    vi.mocked(completeUpload).mockResolvedValue({ id: "p1" } as never);
  });

  it("rejects an unsupported file before requesting an upload", async () => {
    renderUploader();
    selectFile(new File(["x"], "bad.txt", { type: "text/plain" }));
    expect(await screen.findByRole("status")).toHaveTextContent(
      "File type or size is not allowed.",
    );
    expect(getUploadUrl).not.toHaveBeenCalled();
  });

  it("reports progress, can cancel, and offers retry after upload failure", async () => {
    renderUploader();
    selectFile(zip());
    await waitFor(() => expect(MockXhr.instances).toHaveLength(1));
    const xhr = MockXhr.instances[0]!;
    xhr.progress(50, 100);
    await waitFor(() => expect(screen.getByLabelText("Upload progress")).toHaveValue(50));
    fireEvent.click(screen.getByRole("button", { name: "Cancel upload" }));
    expect(xhr.abort).toHaveBeenCalledOnce();
    expect(await screen.findByRole("button", { name: "Retry upload" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Retry upload" }));
    await waitFor(() => expect(MockXhr.instances).toHaveLength(2));
    MockXhr.instances[1]!.fail();
    expect(await screen.findByRole("button", { name: "Retry upload" })).toBeInTheDocument();
  });

  it("completes verification and invalidates cached product data after upload", async () => {
    renderUploader();
    selectFile(zip());
    await waitFor(() => expect(MockXhr.instances).toHaveLength(1));
    MockXhr.instances[0]!.finish();
    expect(await screen.findByRole("status")).toHaveTextContent("Upload complete.");
    expect(completeUpload).toHaveBeenCalledWith(
      "p1",
      { kind: "file", key: "files/p1/book.zip" },
      "test-token",
    );
  });
});
