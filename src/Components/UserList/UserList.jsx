import React, { useContext, useMemo, useState, useEffect } from "react";
import { Button } from "antd";
import { HolderOutlined } from "@ant-design/icons";
import { DndContext } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";

const RowContext = React.createContext({});

const DragHandle = () => {
  const { setActivatorNodeRef, listeners } = useContext(RowContext);
  return (
    <Button
      type="text"
      size="small"
      icon={<HolderOutlined />}
      ref={setActivatorNodeRef}
      {...listeners}
      style={{ cursor: "grab", padding: 0, marginLeft: 8 }}
    />
  );
};

const TodoItem = ({ record, handleEdit, handleDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: record.key });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    background: "rgba(117, 174, 183, 0.26)",
    border: "1px solid #ddd",
    borderRight: "4px solid #3b82f6",
    padding: "16px",
    marginBottom: 16,
    borderRadius: 16,
    display: "flex",
    flexDirection: "column",
    boxShadow: isDragging
      ? "0 4px 12px rgba(0,0,0,0.15)"
      : "0 2px 8px rgba(0,0,0,0.08)",
    position: isDragging ? "relative" : "static",
    zIndex: isDragging ? 999 : "auto",
    direction: "rtl",
    fontFamily: "Tahoma",
    color: "#333",
  };

  const labelStyle = {
    fontWeight: 600,
    marginBottom: 4,
    color: "#1e293b",
  };

  const valueStyle = {
    color: "#475569",
    fontSize: 14,
    lineHeight: "1.8",
  };

  const contextValue = useMemo(
    () => ({ setActivatorNodeRef, listeners }),
    [setActivatorNodeRef, listeners]
  );

  return (
    <RowContext.Provider value={contextValue}>
      <div ref={setNodeRef} style={style} {...attributes}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h3 style={{ fontSize: 18, fontWeight: "bold", margin: 0 }}>
            {record.firstName || "-"} {record.lastName || "-"}
          </h3>
          <DragHandle />
        </div>

        <div style={{ marginTop: 12 }}>
          <div style={labelStyle}>
            سطح زبان:{" "}
            <span style={valueStyle}>{record.englishLevel || "-"}</span>
          </div>
          <div style={labelStyle}>
            استعدادها:{" "}
            <span style={valueStyle}>
              {(record.skills && record.skills.join("، ")) || "-"}
            </span>
          </div>
          <div style={labelStyle}>
            مذهب: <span style={valueStyle}>{record.religion || "-"}</span>
          </div>
          <div style={labelStyle}>
            شماره تماس: <span style={valueStyle}>{record.phone || "-"}</span>
          </div>
          <div style={labelStyle}>
            آدرس: <span style={valueStyle}>{record.address || "-"}</span>
          </div>
          <div style={labelStyle}>
            ایمیل: <span style={valueStyle}>{record.email || "-"}</span>
          </div>
        </div>
        <div className="flex gap-2 justify-end mt-4">
          <button
            onClick={() => handleEdit(record)}
            className="
    text-[13px] 
    bg-[#61ac89] 
    hover:bg-[#52936f] 
    text-white 
    font-bold 
    rounded-2xl 
    w-[93px] 
    h-[42px] 
    transition-colors 
    duration-300
    px-5
    py-1
  "
          >
            Edit
          </button>

          <button
            onClick={() => handleDelete(record.id)}
            className="
    text-[13px] 
    bg-[#61ac89] 
    hover:bg-[#52936f] 
    text-white 
    font-bold 
    rounded-2xl 
    w-[93px] 
    h-[42px] 
    transition-colors 
    duration-300
    px-5
    py-1
  "
          >
            Delete
          </button>
        </div>
      </div>
    </RowContext.Provider>
  );
};

export default function UserTodoList({
  list,
  handleEdit,
  handleDelete,
  userCount,
}) {
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(list.map((item) => ({ ...item, key: item.id })));
  }, [list]);

  const onDragEnd = ({ active, over }) => {
    if (active.id !== over?.id) {
      const oldIndex = data.findIndex((item) => item.key === active.id);
      const newIndex = data.findIndex((item) => item.key === over?.id);
      setData((prev) => arrayMove(prev, oldIndex, newIndex));
    }
  };

  return (
    <div
      style={{
        width: "43%",
        maxWidth: 600,
        height: "700px",
        overflowY: "auto",
        margin: "auto",
        padding: 20,
        backgroundColor: "#f1f5f9",
        borderRadius: 16,
        boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
        direction: "rtl",
        fontFamily: "Tahoma, Arial, sans-serif",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: 30,
          fontWeight: "bold",
          fontSize: 26,
          color: "#0f172a",
          textShadow: "1px 1px 2px rgba(0,0,0,0.2)", // ✅ سایه متن
        }}
      >
        لیست کاربران ({userCount})
      </h2>

      <DndContext modifiers={[restrictToVerticalAxis]} onDragEnd={onDragEnd}>
        <SortableContext
          items={data.map((i) => i.key)}
          strategy={verticalListSortingStrategy}
        >
          {data.map((record) => (
            <TodoItem
              key={record.key}
              record={record}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}
