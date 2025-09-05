import React from "react";
import Button from "react-bootstrap/Button";
import { UserOutlined } from "@ant-design/icons";
import { Avatar } from "antd";

type Atical = {
    id: number;
    tital: string;
    content: string;
    like: boolean;
};

export default function MainContentAtical({ aticals }: { aticals: Atical[] }) {
    return (
        <div className="w-full flex flex-col justify-center items-center bg-purple-100 rounded-2xl p-2 ">
            {aticals.length === 0 ? (
                <div className="w-[90%] p-4 bg-white rounded-2xl">
                    không có bài viết nào.
                </div>
            ) : (
                aticals.map((e) => (
                    <div
                        key={e.id}
                        className="w-[90%] p-4 bg-white rounded-2xl"
                    >
                        <div className="w-ful">
                            <h2>{e.tital}</h2>
                            <p>{e.content}</p>
                        </div>
                        <hr />
                        <div className="flex justify-between items-center">
                            <Button variant="primary">Thích</Button>
                            <Avatar size={30} icon={<UserOutlined />} />
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
