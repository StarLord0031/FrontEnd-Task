import React from 'react';
import Button from '../Button';

/*
Props:
- submission: object with fields
- editable: boolean (show action buttons & inputs when editing)
- isEditing: boolean (current card in edit mode)
- editData: object (values for editing) used only when isEditing true
- onChange: (e) => void for inputs
- onEdit: () => void
- onSave: () => void
- onCancel: () => void
- onDelete: () => void
*/

const FieldRow = ({ label, value, isEditing, name, onChange, smallLabel }) => {
  return (
    <div className="flex items-start" style={{ gap: '10px' }}>
      <div
        className="bg-[white] rounded-[6px] flex-shrink-0"
        style={{ padding: '6px 7px 6px 4px', width: smallLabel ? '77px' : 'auto' }}
      >
        <span
          className={`text-[#000000] ${smallLabel ? 'text-[12px]' : 'text-[18px]'} font-medium leading-[1.219]`}
        >
          {label}
        </span>
      </div>
      <div className="flex-1" style={{ paddingTop: '6px' }}>
        {isEditing ? (
          <input
            type="text"
            name={name}
            value={value}
            onChange={onChange}
            className="w-full bg-[white] border border-gray-300 rounded-[6px] text-[18px] font-medium"
            style={{ padding: '6px 7px 6px 4px' }}
          />
        ) : (
          <span className="text-[#000000] text-[18px] font-medium leading-[1.219]">{value || 'N/A'}</span>
        )}
      </div>
    </div>
  );
};

const SubmissionCard = ({
  submission,
  editable = false,
  isEditing = false,
  editData = {},
  onChange,
  onEdit,
  onSave,
  onCancel,
  onDelete,
}) => {
  const current = isEditing ? editData : submission;
  return (
    <div className="bg-[#FEF2C3] rounded-[6px] w-[345px]" style={{ padding: '20px 18px' }}>
      <div className="flex flex-col" style={{ gap: '15px' }}>
        <FieldRow label="Full Name" name="fullName" value={current.fullName} isEditing={isEditing} onChange={onChange} />
        <FieldRow label="Phone" name="phone" value={current.phone} isEditing={isEditing} onChange={onChange} />
        <FieldRow label="Email" name="email" value={current.email} isEditing={isEditing} onChange={onChange} />
        <FieldRow label="Additional info" name="additionalInfo" value={current.additionalInfo} isEditing={isEditing} onChange={onChange} smallLabel />
        <FieldRow label="Roles" name="roles" value={current.roles} isEditing={isEditing} onChange={onChange} />
        <FieldRow label="Budget" name="budget" value={current.budget} isEditing={isEditing} onChange={onChange} />
        <FieldRow label="Talents" name="talents" value={current.talents} isEditing={isEditing} onChange={onChange} />
        <FieldRow label="Persona" name="persona" value={current.persona} isEditing={isEditing} onChange={onChange} />
      </div>
      {editable && (
        <div className="flex" style={{ gap: '17px', marginTop: '20px' }}>
          {isEditing ? (
            <>
              <Button
                onClick={onSave}
                bgColor="bg-[#000000]"
                textColor="text-white"
                padding="py-[5px] px-[41px]"
                rounded="rounded-[5px]"
                className="text-[15px] leading-[1.219] font-medium w-[138px] h-[27px]"
              >
                Save
              </Button>
              <Button
                onClick={onCancel}
                bgColor="bg-gray-400"
                textColor="text-white"
                padding="py-[5px] px-[41px]"
                rounded="rounded-[5px]"
                className="text-[15px] leading-[1.219] font-medium"
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button
                onClick={onEdit}
                bgColor="bg-[#000000]"
                textColor="text-[white]"
                padding="py-[5px] px-[41px]"
                rounded="rounded-[5px]"
                className="text-[15px] leading-[1.219] font-medium w-[138px] h-[27px]"
              >
                Edit
              </Button>
              <Button
                onClick={onDelete}
                bgColor="bg-[#000000]"
                textColor="text-[white]"
                padding="py-[5px] px-[41px]"
                rounded="rounded-[5px]"
                className="text-[15px] leading-[1.219] font-medium w-[158px] h-[27px]"
              >
                Delete
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default SubmissionCard;
