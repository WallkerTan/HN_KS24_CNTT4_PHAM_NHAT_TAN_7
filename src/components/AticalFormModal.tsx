import React, { useState } from "react";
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
export default function AticalFormModal({
    show,
    aticals,
    setShow,
    AddAtical,
}: {
    aticals: Atical[];
    show: Modalform;
    setShow: (t: Modalform) => void;
    AddAtical: (t: Atical) => void;
}) {
    const handalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFomedata({
            ...fomedata,
            id: aticals.length === 0 ? 1 : aticals[aticals.length - 1].id + 1,
        });

        AddAtical(fomedata);
        setShow({ showForm: false, addAtical: fomedata });
    };
    const [fomedata, setFomedata] = useState<Atical>(show.addAtical);
    return (
        <form
            onSubmit={handalSubmit}
            className="w-[400px] bg-white rounded-2xl flex flex-col items-center p-2 border-1 absolute top-[150px]"
        >
            <div className="flex justify-between gap-[20px] w-full border-b-1">
                <h2>Thêm Bài Viết</h2>
                <button>
                    <h1>X</h1>
                </button>
            </div>
            <div className="w-full">
                <label htmlFor="">Tiêu đề</label>
                <input
                    type="text"
                    value={fomedata.tital}
                    onChange={(e) =>
                        setFomedata({ ...fomedata, tital: e.target.value })
                    }
                    className="border-1 rounded-2xl px-2 py-1 w-full focus:outline-green-400"
                />
            </div>
            <div className="w-full">
                <label htmlFor="">Nội dung</label>
                <input
                    type="text"
                    value={fomedata.content}
                    onChange={(e) =>
                        setFomedata({ ...fomedata, content: e.target.value })
                    }
                    className="border-1 rounded-2xl px-2 py-1 w-full focus:outline-green-400"
                />
            </div>
            <div className="my-[10px] w-full flex justify-end gap-[5px]">
                <button className="btn btn-warning">hủy</button>
                <button className="btn btn-primary" type="submit">
                    đăng
                </button>
            </div>
        </form>
    );
}
