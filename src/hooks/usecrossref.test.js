import { renderHook, waitFor } from "@testing-library/react";
import { useCrossref } from "./useCrossref.js";

global.fetch = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
});

test("fetches papers and returns results", async () => {
  const mockResponse = {
    message: {
      items: [
        {
          DOI: "123",
          title: ["FHIR Paper"],
        },
      ],
    },
  };

  fetch.mockResolvedValueOnce({
    json: async () => mockResponse,
  });

  const { result } = renderHook(() => useCrossref("fhir"));

  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(fetch).toHaveBeenCalledWith(
    "https://api.crossref.org/works?rows=10&query=fhir"
  );

  expect(result.current.results).toEqual(mockResponse.message.items);
});

test("does not fetch when query empty", () => {
  renderHook(() => useCrossref(""));
  expect(fetch).not.toHaveBeenCalled();
});