import { screen, render } from "@testing-library/react";
import AboutUs from "../Components/SbuComponents/ContactUs";
import ContactUs from "../Components/SbuComponents/ContactUs";
import "@testing-library/jest-dom";
import axios from "axios";

jest.mock("axios");

describe("test for routes", () => {
  // test.each(routes)(
  //   "render every component for route $url",
  //   ({ url, element, text }) => {
  //     render(
  //       <BrowserRouter>
  //         <Routes>
  //           <Route path={url} element={element} />
  //         </Routes>
  //       </BrowserRouter>
  //     );

  //     expect(screen.getByText(text)).toBeInTheDocument();
  //   }
  // );
  it("test for contact page", async () => {
    const mockData = { data: { title: "Test title" } };
    axios.get.mockResolvedValueOnce(mockData);

    render(<ContactUs />);

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: /contact/i })
      ).toBeInTheDocument();
    });
  });
});
