import React from "react";
import { render } from "@testing-library/react";
import VehicleList from "..";
import useData from "../useData";

jest.mock("../useData");

const testData = [{ id: "xj" }, { id: "xe" }];

describe("<VehicleList /> Tests", () => {
    it("Should show loading state if it not falsy", () => {
        useData.mockReturnValue([true, "An error occurred", testData]);
        const { queryByTestId } = render(<VehicleList />);

        expect(queryByTestId("loading")).not.toBeNull();
        expect(queryByTestId("error")).toBeNull();
        expect(queryByTestId("results")).toBeNull();
        expect(queryByTestId("empty")).toBeNull();
    });

    it("Should show error if it is not falsy and loading is finished", () => {
        useData.mockReturnValue([false, "An error occurred", testData]);
        const { queryByTestId } = render(<VehicleList />);

        expect(queryByTestId("loading")).toBeNull();
        expect(queryByTestId("error")).not.toBeNull();
        expect(queryByTestId("results")).toBeNull();
        expect(queryByTestId("empty")).toBeNull();
    });

    it("Should show results if loading successfully finished", () => {
        useData.mockReturnValue([false, false, testData]);
        const { queryByTestId } = render(<VehicleList />);

        expect(queryByTestId("loading")).toBeNull();
        expect(queryByTestId("error")).toBeNull();
        expect(queryByTestId("results")).not.toBeNull();
        expect(queryByTestId("empty")).toBeNull();
    });

    // test added to check for empty state if nothing is returned from API
    it("Should show empty state if loading is finished, there are no errors and no data", () => {
        useData.mockReturnValue([false, false, []]);
        const { queryByTestId } = render(<VehicleList />);

        expect(queryByTestId("loading")).toBeNull();
        expect(queryByTestId("error")).toBeNull();
        expect(queryByTestId("results")).toBeNull();
        expect(queryByTestId("empty")).not.toBeNull();
    });
});
