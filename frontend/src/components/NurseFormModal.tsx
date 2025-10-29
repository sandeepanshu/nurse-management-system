import React from 'react';
import { Modal, Form, Input, DatePicker, InputNumber } from 'antd';
import dayjs from 'dayjs';

interface Props {
  open:boolean;
  onCancel:()=>void;
  onSubmit:(v:any)=>void;
  initialValues?:any;
}

const NurseFormModal:React.FC<Props> = ({open,onCancel,onSubmit,initialValues})=>{
  const [form] = Form.useForm();

  React.useEffect(()=>{
    if(initialValues){
      form.setFieldsValue({...initialValues, dob: dayjs(initialValues.dob)});
    } else {
      form.resetFields();
    }
  },[initialValues, form]);

  return (
    <Modal title={initialValues? 'Edit Nurse' : 'Add Nurse'} open={open} onCancel={onCancel} onOk={()=>{
      form.validateFields().then(values=>{
        const payload = {...values, dob: values.dob.format('YYYY-MM-DD')};
        onSubmit(payload);
      });
    }}>
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{required:true}]}>
          <Input />
        </Form.Item>
        <Form.Item name="license_number" label="License Number" rules={[{required:true}]}>
          <Input />
        </Form.Item>
        <Form.Item name="dob" label="Date of Birth" rules={[{required:true}]}>
          <DatePicker />
        </Form.Item>
        <Form.Item name="age" label="Age" rules={[{required:true}]}>
          <InputNumber min={1} max={120} style={{width:'100%'}} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default NurseFormModal;
