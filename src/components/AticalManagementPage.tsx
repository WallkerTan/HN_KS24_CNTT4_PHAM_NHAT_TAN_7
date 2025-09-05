import React, { useEffect, useState } from "react";
import FilterAtical from "./FilterAtical";
import MainContentAtical from "./MainContentAtical";
import AticalFormModal from "./AticalFormModal";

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
export default function AricalManagementPage() {
    const [aticals, setAticals] = useState<Atical[]>([]);
    const [show, setShow] = useState<Modalform>({
        showForm: false,
        addAtical: { id: -1, tital: "", content: "", like: false },
    });
    useEffect(() => {
        const dataLocal = localStorage.getItem("students");
        if (!dataLocal) return;
        setAticals([{ id: 1, tital: "s", content: "ds", like: false }]);
    });
    const AddAtical = (t: Atical) => {
        const temp = [...aticals, t];
        setAticals(temp);
    };
    useEffect(() => {}, [aticals]);
    return (
        <div className="flex flex-col p-3 items-center w-[80%] h-[80%] bg-amber-50 rounded-2xl relative">
            {show.showForm && (
                <AticalFormModal
                    show={show}
                    AddAtical={AddAtical}
                    setShow={setShow}
                    aticals={aticals}
                />
            )}
            <header className="flex gap-[20px] justify-center items-center bg-amber-50">
                <div className="flex justify-center items-center rounded-2xl bg-amber-100 w-[100px] h-[100px]">
                    {aticals.length} <br />
                    bài viết
                </div>
                <div className="flex justify-center items-center rounded-2xl bg-amber-100 w-[100px] h-[100px]">
                    1 <br />
                    lượt thích
                </div>
            </header>
            <main>
                <FilterAtical setShow={setShow} />
                <MainContentAtical aticals={aticals} />
            </main>
        </div>
    );
}
