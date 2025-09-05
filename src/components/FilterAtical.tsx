import React from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

type Atical = {
    id: number;
    tital: string;
    content: string;
    like: boolean;
};
type Modalform = {
    showForm: boolean;
    addAtical: Atical;
};

export default function FilterAtical({
    setShow,
}: {
    setShow: (t: Modalform) => void;
}) {
    return (
        <div className="w-full h-[120px] bg-red-100 p-4 rounded-2xl m-4 flex flex-col gap-[20px] justify-center items-center">
            <div className="flex justify-center items-center w-[100%]">
                <div>Lọc Theo</div>
                <Form.Select aria-label="Default select example">
                    <option>Open this select menu</option>
                    <option value="1">Tất cả bài </option>
                    <option value="2">Two</option>
                </Form.Select>
            </div>
            <Button
                variant="primary"
                onClick={() =>
                    setShow({
                        showForm: true,
                        addAtical: {
                            id: -1,
                            tital: "",
                            content: "",
                            like: false,
                        },
                    })
                }
            >
                Thêm bài viết
            </Button>
        </div>
    );
}
